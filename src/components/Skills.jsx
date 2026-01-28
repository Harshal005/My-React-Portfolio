import React from 'react'
import style from "../css/skills.module.css"
import html from "../assets/html.png"
import css from "../assets/CSS3logo.png"
import js from "../assets/js4.png"
import react from "../assets/react.png"
import github from "../assets/github.png"
import git from "../assets/Git.png"
import java from "../assets/javalogo (2).png"
import sql from "../assets/sqllogo.png"

const skillsData = [
  { id: 1, Name: "HTML5", icon: html },
  { id: 2, Name: "CSS3", icon: css },
  { id: 3, Name: "JavaScript", icon: js },
  { id: 4, Name: "React.js", icon: react },
  { id: 5, Name: "Git", icon: git },
  { id: 6, Name: "GitHub", icon: github },
  { id: 7, Name: "Java", icon: java },
  { id: 8, Name: "Sql", icon: sql },
];

const Skills = () => {



  return (
    <section className={style.skills}>
      <h2 className={style.title}>My Skills</h2>
      <p className={style.subtitle}>
        Technologies and tools I use to build web applications
      </p>
      

      <div className={style.skills_grid}>
        {
          skillsData.map((skill)=>{
            return (

              <div key={skill.id} className={style.skill_card}>
                <img src={skill.icon} alt={skill.Name} />
                {/* <h4>{skill.Name}</h4> */}
              </div>
            )
          })
        }
      </div>
    </section>
  )
}

export default Skills