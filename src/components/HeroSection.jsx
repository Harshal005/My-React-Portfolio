
import React from 'react'
import profilePhoto from "../assets/MyImage.jpg"
import style from "../css/herosection.module.css"
import gesture from "../assets/hi image.png"

const HeroSection = () => {
  return (
    <section className={style.hero}>
      <div className={style.container}>

        <div className={style.hero_image}>
          <img src={profilePhoto} alt="Harshal Patil" />
        </div>

        <p className={style.intro}>
          Hi! I’m Harshal <img src={gesture} alt="" />
        </p>

        <h1 className={style.title}>
          Java full stack Developer <br /> based in <span>India.</span>
        </h1>

        <p className={style.desc}>
          I am a frontend developer focused on building clean,
          responsive and user-friendly web experiences.
        </p>

        <div className={style.buttons}>
          <button className={style.primary}>contact me <i className="ri-arrow-right-line"></i></button>
          <button className={style.secondary}>my resume <i className="ri-download-2-line"></i></button>
        </div>

      </div>
    </section>
  )
}

export default HeroSection