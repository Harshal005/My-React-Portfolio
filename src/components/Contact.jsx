import React from 'react'
import style from "../css/contact.module.css"

const Contact = () => {
  return (
    <section className={style.contact}>
      <h2>Connect with me</h2>
      <h1>Get In Touch</h1>

      <p>I'd love to hear from you! If you have any questions, comments or feedback, please use the form below.</p>

      
          <form action="" className={style.form}>

            <input type="text" name="from_name" id="" required placeholder='Your Name'/>

            <input type="email" name="from_email" id="" placeholder='Your Email' required/>

            <textarea name="message" id="Your Message" placeholder='Your Message'></textarea>

            <button type='submit'>Send Message</button>
          </form>
        

      
    </section>
  )
}

export default Contact