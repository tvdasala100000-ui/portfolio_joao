const formulario = document.querySelector('#formulario')
const status = document.querySelector('#status')

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault()
  const nome = document.querySelector('#nome').value.trim()
  status.textContent = `Mensagem preparada, ${nome}! Obrigado pelo contato.`
  formulario.reset()
})
