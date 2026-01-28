import React from 'react'
import style from "../css/footer.module.css";

const Footer = () => {
  return (
    <footer className={style.footer}>
        <h2 className={style.footer_logo}>Harshal<span style={{color:"rgb(93, 34, 255)"}}>.dev</span></h2>

      <p className={style.footer_text}>
        Full Stack Developer • Core Java • HTML • CSS • JavaScript • React • GSAP 
      </p>

      <div className={style.footer_socials}>
        <a href="https://github.com/yourusername" target="_blank">GitHub</a>
        <a href="https://linkedin.com/in/yourusername" target="_blank">LinkedIn</a>
        <a href="https://instagram.com/yourusername" target="_blank">Instagram</a>
      </div>

      <p className="footer-copy">
        © {new Date().getFullYear()} Harshal Patil. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer