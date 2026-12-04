const form = document.querySelector('#jogo')
const palpite = document.querySelector('#palpite')
const mensagem = document.querySelector('#mensagem')
const reiniciar = document.querySelector('#reiniciar')

let numeroSecreto = Math.floor(Math.random() * 100) + 1
let tentativas = 0

form.addEventListener('submit', (evento) => {
  evento.preventDefault()

  const valor = Number(palpite.value)
  if (!valor || valor < 1 || valor > 100) {
    mensagem.textContent = 'Digite um número entre 1 e 100.'
    return
  }

  tentativas += 1

  if (valor === numeroSecreto) {
    mensagem.textContent = `Você acertou em ${tentativas} ${tentativas === 1 ? 'tentativa' : 'tentativas'}!`
    reiniciar.hidden = false
    palpite.disabled = true
  } else if (valor < numeroSecreto) {
    mensagem.textContent = 'O número secreto é maior.'
  } else {
    mensagem.textContent = 'O número secreto é menor.'
  }

  palpite.select()
})

reiniciar.addEventListener('click', () => {
  numeroSecreto = Math.floor(Math.random() * 100) + 1
  tentativas = 0
  palpite.disabled = false
  palpite.value = ''
  reiniciar.hidden = true
  mensagem.textContent = 'Novo número escolhido. Boa sorte!'
  palpite.focus()
})
