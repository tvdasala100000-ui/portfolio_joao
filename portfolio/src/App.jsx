import Hero from "./components/Hero/Hero.jsx"
import { useEffect, useState } from 'react'
import Secao from './components/Secao/Secao.jsx'
import Perfil from './components/Perfil/Perfil.jsx'
import Card from './components/Card/Card.jsx'
import Badge from './components/Badge/Badge.jsx'
import Formacao from './components/Formacao/Formacao.jsx'
import Footer from './components/Footer/Footer.jsx'
import Header from './components/Header/Header.jsx'
import Icone from './components/Icone/Icone.jsx'
import ListaProjetos from './components/ListaProjetos/ListaProjetos.jsx'
import { perfil } from "./data/perfil.js"
import { projetos } from './data/projetos.js'
import { coresDasTecnologias } from './data/tecnologias.js'

function App() {
  const [tema, setTema] = useState(() => {
    const temaSalvo = localStorage.getItem('portfolio-tema')
    return temaSalvo === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema)
    localStorage.setItem('portfolio-tema', tema)
  }, [tema])

  function alternarTema() {
    setTema((temaAtual) => temaAtual === 'light' ? 'dark' : 'light')
  }

  return (
    <>
      <a className="pular-link" href="#conteudo">pular para o conteúdo</a>
      <Header
        usuario={perfil.usuario}
        tema={tema}
        aoAlternarTema={alternarTema}
      />
      <main id="conteudo">
        <Hero
          nome={perfil.titulo}
          cargo={perfil.cargo}
          resumo={perfil.resumo}
          cidade={perfil.cidade}
        />
        <Secao id="sobre">
          <p className="etiqueta-secao">01 / Projeto</p>
          <h2 className="secao__titulo">Quem sou eu</h2>
          <div className="sobre">
            <Perfil
              nome={perfil.nome}
              cidade={perfil.cidade}
              resumo={perfil.resumo}
              bio={perfil.bio}
            />
            <Card>
              <h3 className="rotulo">Habilidades</h3>
              <div className="lista-etiquetas lista-etiquetas--grande">
                {perfil.habilidades.map((habilidade) => (
                  <Badge
                    key={habilidade}
                    texto={habilidade}
                    cor={coresDasTecnologias[habilidade]}
                  />
                ))}
              </div>
            </Card>
          </div>
        </Secao>
        <Secao id="formacao" alternada>
          <p className="etiqueta-secao">02 / formação</p>
          <h2 className="secao__titulo">Onde estudei</h2>
          <Formacao itens={perfil.formacao} />
        </Secao>
        <Secao id="projetos">
          <p className="etiqueta-secao">03 / projetos</p>
          <h2 className="secao__titulo">Projetos</h2>
          <ListaProjetos projetos={projetos} />
        </Secao>
        <Secao id="contato">
          <div className="chamada">
            <div className="chamada__texto">
              <h2>
                Vamos <span>conversar?</span>
              </h2>
              <p>Estou em busca do primeiro estágio. Me mande uma mensagem!</p>
            </div>
            <a
              className="chamada__email"
              href={`mailto:${perfil.email}`}
            >
              {perfil.email}
            </a>
            <a
              className="botao botao--primario"
              href={`mailto:${perfil.email}`}
            >
              mandar e-mail <Icone nome="seta" tamanho={18} />
            </a>
          </div>
        </Secao>
      </main>
      <Footer nome={perfil.nome} email={perfil.email} />
    </>
  )
}

export default App
