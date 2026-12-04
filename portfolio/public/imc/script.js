const form = document.querySelector('#form-imc')
const pesoInput = document.querySelector('#peso')
const alturaInput = document.querySelector('#altura')
const erro = document.querySelector('#erro')
const resultado = document.querySelector('#resultado')
const valorImc = document.querySelector('#valor-imc')
const classificacao = document.querySelector('#classificacao')

function obterClassificacao(imc) {
  if (imc < 18.5) return 'Abaixo do peso'
  if (imc < 25) return 'Peso adequado'
  if (imc < 30) return 'Sobrepeso'
  if (imc < 35) return 'Obesidade grau I'
  if (imc < 40) return 'Obesidade grau II'
  return 'Obesidade grau III'
}

form.addEventListener('submit', (evento) => {
  evento.preventDefault()

  const peso = Number(pesoInput.value)
  const altura = Number(alturaInput.value)

  if (!peso || !altura || peso < 1 || altura < 0.5) {
    erro.textContent = 'Informe um peso e uma altura válidos.'
    resultado.hidden = true
    return
  }

  if (peso > 500 || altura > 2.5) {
    erro.textContent = 'Confira os valores informados.'
    resultado.hidden = true
    return
  }

  const imc = peso / (altura * altura)

  erro.textContent = ''
  valorImc.textContent = imc.toFixed(1).replace('.', ',')
  classificacao.textContent = obterClassificacao(imc)
  resultado.hidden = false
})
