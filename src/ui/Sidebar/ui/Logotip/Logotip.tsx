import React from 'react'
import './logotip.css'
import icons from '../../../../utils/iconExport'

const Logotip = () => {
  return (
    <section className='logotip'>
      <div className='logotip__logo'>
        <img src={icons.minibabaLogo} alt="logo shop" />
      </div>
      <div className='logotip__title'>
        <h1 className='logotip__heading'>Minibaba Seller</h1>
        <p className='logotip__info'>Wholesale Panel</p>
      </div>
    </section>
  )
} 

export default Logotip
