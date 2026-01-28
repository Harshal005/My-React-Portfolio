import React, { useState } from 'react'
import style from "../css/navbar.module.css"

const Navbar = () => {

  let [menuOpen, setMenuOpen] = useState(false);


  return (
    <nav className={style.navbar}>
      <div className={style.nav_container}>

        <h2 className={style.logo}>
          Harshal<span style={{color:"rgb(93, 34, 255)"}}>.dev</span>
        </h2>

        <ul className={style.nav_links}>
          <li><a href="">Home</a></li>
          <li><a href="">About</a></li>
          <li><a href="">Skills</a></li>
          <li><a href="">Projects</a></li>
          <li><a href="">Contact</a></li>
        </ul>

        
           <div className={style.menu_icon}>
          

          <i className="ri-menu-line" onClick={()=>setMenuOpen(true)}></i>
          
        </div> 
        
      
      </div>

      {
        menuOpen && ( <div className={`${style.menu_section} ${style.menu_open}`}>
        <i className="ri-close-line" onClick={()=>{
          setMenuOpen(false)
        }}></i>
        <ul className={style.menu_links}>
          <li><a href="" onClick={()=>setMenuOpen(false)} >Home</a></li>
          <li><a href="" onClick={()=>setMenuOpen(false)}>About</a></li>
          <li><a href="" onClick={()=>setMenuOpen(false)}>Skills</a></li>
          <li><a href="" onClick={()=>setMenuOpen(false)}>Projects</a></li>
          <li><a href="" onClick={()=>setMenuOpen(false)}>Contact</a></li>
        </ul>
      </div> )
      }
      
    </nav>
  )
}

export default Navbar