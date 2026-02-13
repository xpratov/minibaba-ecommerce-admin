import React, { useState } from 'react'
import './sidebar.css'
import { Link } from 'react-router-dom'
import Logotip from './ui/Logotip/Logotip'
import icons from '../../utils/iconExport'
import Profile from './ui/Profile/Profile'

const menu = [
  {
    id: 1,
    title: "Asosiy Panel",
    path: "/dashboard",
    icon: <svg width="25" height="24" viewBox="0 0 25 24" fill="inherit" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 9V3H21V9H13ZM3 13V3H11V13H3ZM13 21V11H21V21H13ZM3 21V15H11V21H3ZM5 11H9V5H5V11ZM15 19H19V13H15V19ZM15 7H19V5H15V7ZM5 19H9V17H5V19Z" fill="inherit"/>
  </svg>,
  },
  {
    id: 2,
    title: "Mahsulotlar",
    path: "/products",
    icon: <svg width="25" height="24" viewBox="0 0 25 24" fill="inherit" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 22C4.45 22 3.97917 21.8042 3.5875 21.4125C3.19583 21.0208 3 20.55 3 20V8.725C2.7 8.54167 2.45833 8.30417 2.275 8.0125C2.09167 7.72083 2 7.38333 2 7V4C2 3.45 2.19583 2.97917 2.5875 2.5875C2.97917 2.19583 3.45 2 4 2H20C20.55 2 21.0208 2.19583 21.4125 2.5875C21.8042 2.97917 22 3.45 22 4V7C22 7.38333 21.9083 7.72083 21.725 8.0125C21.5417 8.30417 21.3 8.54167 21 8.725V20C21 20.55 20.8042 21.0208 20.4125 21.4125C20.0208 21.8042 19.55 22 19 22H5ZM5 9V20H19V9H5ZM4 7H20V4H4V7ZM9 14H15V12H9V14Z" fill="inherit"/>
    </svg>
    ,
  },
  {
    id: 3,
    title: "Buyurtmalar",
    path: "/orders",
    icon: <svg width="25" height="24" viewBox="0 0 25 24" fill="inherit" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 22C6.45 22 5.97917 21.8042 5.5875 21.4125C5.19583 21.0208 5 20.55 5 20C5 19.45 5.19583 18.9792 5.5875 18.5875C5.97917 18.1958 6.45 18 7 18C7.55 18 8.02083 18.1958 8.4125 18.5875C8.80417 18.9792 9 19.45 9 20C9 20.55 8.80417 21.0208 8.4125 21.4125C8.02083 21.8042 7.55 22 7 22ZM17 22C16.45 22 15.9792 21.8042 15.5875 21.4125C15.1958 21.0208 15 20.55 15 20C15 19.45 15.1958 18.9792 15.5875 18.5875C15.9792 18.1958 16.45 18 17 18C17.55 18 18.0208 18.1958 18.4125 18.5875C18.8042 18.9792 19 19.45 19 20C19 20.55 18.8042 21.0208 18.4125 21.4125C18.0208 21.8042 17.55 22 17 22ZM6.15 6L8.55 11H15.55L18.3 6H6.15ZM5.2 4H19.95C20.3333 4 20.625 4.17083 20.825 4.5125C21.025 4.85417 21.0333 5.2 20.85 5.55L17.3 11.95C17.1167 12.2833 16.8708 12.5417 16.5625 12.725C16.2542 12.9083 15.9167 13 15.55 13H8.1L7 15H19V17H7C6.25 17 5.68333 16.6708 5.3 16.0125C4.91667 15.3542 4.9 14.7 5.25 14.05L6.6 11.6L3 4H1V2H4.25L5.2 4ZM8.55 11H15.55H8.55Z" fill="inherit"/>
    </svg>
    ,
  },
  {
    id: 4,
    title: "Xabarlar",
    path: "/messages",
    icon: <svg width="25" height="24" viewBox="0 0 25 24" fill="inherit" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 14H14V12H6V14ZM6 11H18V9H6V11ZM6 8H18V6H6V8ZM2 22V4C2 3.45 2.19583 2.97917 2.5875 2.5875C2.97917 2.19583 3.45 2 4 2H20C20.55 2 21.0208 2.19583 21.4125 2.5875C21.8042 2.97917 22 3.45 22 4V16C22 16.55 21.8042 17.0208 21.4125 17.4125C21.0208 17.8042 20.55 18 20 18H6L2 22ZM5.15 16H20V4H4V17.125L5.15 16ZM4 16V4V16Z" fill="inherit"/>
    </svg>
    ,
  },
  {
    id: 5,
    title: "Statistika",
    path: "/stat",
    icon: <svg width="25" height="24" viewBox="0 0 25 24" fill="inherit" xmlns="http://www.w3.org/2000/svg">
    <path d="M7 17H9V12H7V17ZM15 17H17V7H15V17ZM11 17H13V14H11V17ZM11 12H13V10H11V12ZM5 21C4.45 21 3.97917 20.8042 3.5875 20.4125C3.19583 20.0208 3 19.55 3 19V5C3 4.45 3.19583 3.97917 3.5875 3.5875C3.97917 3.19583 4.45 3 5 3H19C19.55 3 20.0208 3.19583 20.4125 3.5875C20.8042 3.97917 21 4.45 21 5V19C21 19.55 20.8042 20.0208 20.4125 20.4125C20.0208 20.8042 19.55 21 19 21H5ZM5 19H19V5H5V19ZM5 5V19V5Z" fill="inherit"/>
    </svg>
    ,
  }
]

const Sidebar = () => {
  const [selected, setSelected]=useState<number>(1)

  return (
    <section className='sidebar'>
      <div className='sidebar__main'>
        <Logotip/>
        <ul className='sidebar__menu'>
          {menu.map((item) => (
            <li key={item.id} className='sidebar__item' style={selected==item.id ? {backgroundColor: "#F47B2510"} : {backgroundColor: "var(--white)"}}>
              <Link onClick={()=>{setSelected(item.id)}} to={item.path} className='sidebar__link' style={selected==item.id ? {fill: "var(--primary)"}: {fill: "var(--gray)"}}>
                {item.icon}
                <span className={`sidebar__linktitle ${selected==item.id && "sidebar__linktitle--selected"}`} >{item.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <footer className='sidebar__footer'>
        <a className='sidebar__settings' href="/settings">
          <img src={icons.settingsIcon} alt="settings" />
          <span className='sidebar__sozlamalar'>Sozlamalar</span>
        </a>
        <Profile/>
      </footer>
    </section>
  )
}

export default Sidebar
