
import { useRef, useState } from "react";
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const serviceId = "service_drc9hk5";
    const templateId = "template_msjsd06";
    const publicKey = "hL_xy4VadnumvucMD";

    const templateParams = {
      form_name: name,
      form_email: email,
      to_name: 'lakshmi',
      message: message,
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then((response) => {
        console.log("Email sent successfully", response);
        setName("");
        setEmail("");
        setMessage("");
      })
      .catch((error) => {
        console.log('Error sending email:', error);
      });
  };

  return (
    <section className="contact" data-page="contact">
      <header>
        <h2 className="h2 article-title">Contact</h2>
      </header>
      <section className="contact-form">
        <h3 className="h3 form-title">Contact Form</h3>
        <form 
          ref={form} 
          onSubmit={handleSubmit}
          className="form" 
          data-form>
          
          <div className="input-wrapper">
            <input 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              name="fullname"
              className="form-input" 
              placeholder="Full name"
              required 
              data-form-input 
            />

            <input 
              type="email" 
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-input" 
              placeholder="Email address" 
              required 
              data-form-input 
            />
          </div>

          <textarea 
            name="message" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="form-input" 
            placeholder="Your Message" 
            required 
            data-form-input
          ></textarea>

          <button className="form-btn" type="submit" data-form-btn>
            <ion-icon name="paper-plane"></ion-icon>
            <span>Send Message</span>
          </button>
        </form>
      </section>
    </section>
  );
};

export default Contact;
