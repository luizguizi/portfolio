import React from 'react'
import styles from './Contactme.module.css'
import emailicon from '../src/assets/Logo/email 1.png'
import phoneicon from '../src/assets/Logo/phone 1.png'
import giticon from '../src/assets/Logo/github 1.png'
import linkedin from '../src/assets/Logo/linkein 1.png'

const Contactme = () => {
  return (
     <div className={styles.container}>
        
        <div className={styles.content}>
          <div className={styles.photo}>
            </div>
    
          <div className={styles.info}>
          <div className={styles.info_text}>
          <h1>Luiz Guilherme Guizi</h1>
          <h4>Analista de Sistemas <br />26 Anos, Curitiba, PR</h4>
          <div className={styles.contato_info}>
          <span className={styles.contato_item}><img src={emailicon}alt="email icon" /> guilhermeluizguizi@outlook.com</span><br />
          </div>
          <div className={styles.contato_info}>
          <span className={styles.contato_item}><img src={phoneicon}alt="email icon" /> (41) 99599-0715</span><br />
          </div>
          <div className={styles.contato_info}>
          <span className={styles.contato_item}><img src={giticon}alt="email icon" /> /luiz.guizi</span><br />
          </div>
          <div className={styles.contato_info}>
          <span className={styles.contato_item}><img src={linkedin}alt="email icon" /> /luiz.guizi</span><br />
          </div>
            </div>
            
            </div>
            
        </div>
       {/*<button className={styles.button}>
              <span>Contato</span>
            </button>*/} 
        </div>

  
  )
}

export default Contactme