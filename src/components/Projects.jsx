import React from 'react'
import style from "../css/projects.module.css"
import image1 from "../assets/MithaiJunctionSS.PNG"

const Projects = () => {

  const projects = [
    {
      title: "Mithai Junction - Online Sweet Mart",
      description: "Mithai Junction is a responsive online sweet mart website developed using HTML, CSS, and JavaScript. It includes multiple product pages, a cart and checkout system powered by LocalStorage, and smooth interactive animations using GSAP and Locomotive Scroll for an enhanced user experience.",
      image: image1,
      tech: ["HTML", "CSS", "JavaScript", "GSAP", "Locomotive Scroll"],
      liveLink: "https://harshal005.github.io/Mithai-Junction/",
      codeLink: "https://github.com/Harshal005/Mithai-Junction.git",
    },
    {
      title: "Personal Portfolio Website",
      description: "A modern personal portfolio website built using React.js, featuring smooth scrolling and scroll-based animations powered by GSAP and Locomotive Scroll, designed to showcase projects and skills with an interactive user experience.",
      image: "https://images.stockcake.com/public/a/8/7/a878486a-27b3-4c4e-9ab7-4227831a98dc_large/software-developer-working-stockcake.jpg",
      tech: ["ReactJs", "GSAP"],
      liveLink: "#",
      codeLink: "#",
    },
  ];

  return (
    <section className={style.projectsSection}>
      <h1>My Projects</h1>
      {
        projects.map((proj, index) => (
          <div key={index}
          className={`${style.projectCard} ${
            index % 2 !== 0 ? style.reverse : ""
          }`}>

            <div className={style.projectImage}>
              <img src={proj.image} alt={proj.title} />
            </div>

            <div className={style.projectDescription}>
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <p><b>Tech Stack : </b>{proj.tech.join(" | ")}</p>
              <div className={style.links}>
                <a href={proj.liveLink}>Live Demo</a>
                <a href={proj.codeLink}>Code</a>
              </div>
            </div>

          </div>
        ))
      }
    </section>
  )
}

export default Projects