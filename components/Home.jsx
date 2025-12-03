import React from 'react'
import styles from '../components/Home.module.css'
const Home = () => {
  return (
    <div className={styles.container}>
    
    <div className={styles.content}>

      <div className={styles.info}>
      <div className={styles.info_text}>
      <h2>Olá, eu sou Luiz Guilherme</h2>
      <h4>Seja Bem-vindo ao meu portfolio!</h4>
      <p>Neste portfólio, você vai conhecer um pouco da minha trajetória, projetos que estou desenvolvendo e as habilidades que venho construindo com dedicação.

Estou em constante evolução e aberto a novas oportunidades. Sinta-se à vontade para explorar e conhecer mais sobre mim.
      </p>
        </div>
        <div className={styles.photo}>
        </div>
        </div>
        
    </div>
    <button className={styles.button}>
          <span>Contato</span>
        </button>
    </div>
  )
}

export default Home