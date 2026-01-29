import React from 'react'
import style from "../css/about.module.css"
import aboutImage from "../assets/AboutImage.jpg"
import vscode from "../assets/vscode.png"
import reacticon from "../assets/react.svg"
import chatgpt from "../assets/chatgpt.png"
import ecllipse from "../assets/ecllipse.png"
import github from "../assets/github.png"

const About = () => {
  return (
    <div style={{ paddingTop : "7rem" }}>
      <p style={{ textAlign:"center", fontSize: "1.6rem", marginBottom : "0.7rem" }}>Introduction</p>
      <h1 className={style.pageTitle}>About Me</h1>

      <div className={style.about_container}>
        <div className={style.about_image}>
          <img src={aboutImage} alt="" />

          {/* <div className={style.rotate_badge}>
            <span>Full Stack Java Developer</span>
            <div className={style.badge_icon}>👨‍💻</div>
          </div> */}
        </div>

        <div className={style.about_details}>
          <p>I am an experienced Frontend Developer with over a decade of professional expertise in the field. Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth.</p>

          <ul className={style.cards}>
            <li>
              <i className="ri-code-s-slash-line"></i>
              <p>Languages</p>
              <span>HTML, CSS, JavaScript, ReactJs, Core Java</span>

            </li>
            <li>
              <i className="ri-graduation-cap-line"></i>
              <p>Education</p>
              <span>Masters in Computer Application</span>
            </li>
            <li>
              <i className="ri-briefcase-2-line"></i>
              <p>Projects</p>
              <span>Build 2 Projects</span>
              </li>
          </ul>

          <p>Tools I Use</p>

          <div className={style.tools_cards}>
            <div>
              <img src={vscode} alt="" />
            </div>
            <div>
              <img src={reacticon} alt="" />
            </div>
            <div>
              <img src={chatgpt} alt="" />
            </div>
            <div>
              <img src={ecllipse} alt="" />
            </div>
            <div>
              <img src={github} alt="" />
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default About