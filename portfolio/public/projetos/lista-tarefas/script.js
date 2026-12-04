const form = document.querySelector('#form-tarefa')
const input = document.querySelector('#nova-tarefa')
const lista = document.querySelector('#lista')
const limpar = document.querySelector('#limpar')

const tarefas = JSON.parse(localStorage.getItem('tarefas-portfolio') || '[]')

function salvar() {
  localStorage.setItem('tarefas-portfolio', JSON.stringify(tarefas))
  limpar.hidden = !tarefas.some((tarefa) => tarefa.concluida)
}

function renderizar() {
  lista.replaceChildren()

  tarefas.forEach((tarefa, indice) => {
    const item = document.createElement('li')
    item.className = tarefa.concluida ? 'concluida' : ''

    const checkbox = document.createElement('input')
    checkbox.type = 'checkbox'
    checkbox.checked = tarefa.concluida
    checkbox.setAttribute('aria-label', `Marcar ${tarefa.texto}`)
    checkbox.addEventListener('change', () => {
      tarefas[indice].concluida = checkbox.checked
      salvar()
      renderizar()
    })

    const texto = document.createElement('span')
    texto.textContent = tarefa.texto

    const remover = document.createElement('button')
    remover.type = 'button'
    remover.textContent = 'Remover'
    remover.addEventListener('click', () => {
      tarefas.splice(indice, 1)
      salvar()
      renderizar()
    })

    item.append(checkbox, texto, remover)
    lista.append(item)
  })

  salvar()
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault()
  const texto = input.value.trim()
  if (!texto) return

  tarefas.push({ texto, concluida: false })
  input.value = ''
  salvar()
  renderizar()
})

limpar.addEventListener('click', () => {
  for (let indice = tarefas.length - 1; indice >= 0; indice -= 1) {
    if (tarefas[indice].concluida) tarefas.splice(indice, 1)
  }
  salvar()
  renderizar()
})

renderizar()
