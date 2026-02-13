import React from 'react'
import "./header.css"
import icons from '../../utils/iconExport'

const Header = () => {
  return (
    <header className='header'>
      <div className='header__start'>
        <h2 className='header__heading'>Mahsulotlar</h2>
        <div className='header__forma'>
          <img src={icons.lupaIcon} alt="lupa" />
          <input className='header__input' type="search" placeholder="Mahsulot nomi yoki SKU bo'yicha qidiruv..."  />
        </div>
      </div>
      <div className='header__end'>
        <button className='header__button'>
          <img src={icons.language} alt="language" />
        </button>
        <button className='header__button'>
          <img src={icons.notificationIcon} alt="notifications" />
        </button>
      </div>
    </header>
  )
}

export default Header
