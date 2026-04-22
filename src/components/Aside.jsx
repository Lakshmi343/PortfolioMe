import { GiCalendar, GiClawSlashes, GiMailbox, GiMayanPyramid, GiPhone, } from "react-icons/gi";
import { FaGithub ,FaLinkedin } from "react-icons/fa";

const Aside = () => {
  return (
    <aside className="sidebar">
        <div className="sidebar-info">
         

          <div className="info-content">
            <h1 className="name" title="Richard hanrick">
             Lakshmi.k
            </h1>

            <p className="title">FULl STACK DEVELOPER </p>
          </div>

          <button className="info_more-btn" data-sidebar-btn>
            <span>Show Contacts</span>

            <GiClawSlashes />
          </button>
        </div>

        <div className="sidebar-info_more">
          <div className="separator"></div>

          <ul className="contacts-list">
            <li className="contact-item">
              <div className="icon-box">
                <GiMailbox/>
                
              </div>

              <div className="contact-info">
                <p className="contact-title">Email</p>

                <a href="lakshminairkalleri@gmail.com" className="contact-link">
                 lakshminairkalleri@gmail.com
                </a>
              </div>
            </li>

            <li className="contact-item">
              <div className="icon-box">
                <GiPhone/>
              </div>

              <div className="contact-info">
                <p className="contact-title">Phone</p>

                <a href="tel:+12133522795" className="contact-link">
                 9567624215
                </a>
              </div>
            </li>

            <li className="contact-item">
              <div className="icon-box">
                
                
              <FaGithub />
               
              </div>

              <div className="contact-info">
              <a href="https://github.com/Lakshmi343" className="contact-link">
              Lakshmi343
                </a>
              </div>
            </li>

            <li className="contact-item">
              <div className="icon-box">
                
                
              <FaLinkedin />
               
              </div>

              <div className="contact-info">
              <a href="https://www.linkedin.com/in/lakshmi-k-50a916282/" className="contact-link">
             lakshmi.k
                </a>
              </div>
            </li>
           
          </ul>

          <div className="separator"></div>

          <ul className="social-list">
            <li className="social-item">
              <a href="#" className="social-link">
                <ion-icon name="logo-facebook"></ion-icon>
              </a>
            </li>

            <li className="social-item">
              <a href="#" className="social-link">
                <ion-icon name="logo-twitter"></ion-icon>
              </a>
            </li>

            <li className="social-item">
              <a href="#" className="social-link">
                <ion-icon name="logo-instagram"></ion-icon>
              </a>
            </li>
          </ul>
        </div>
      </aside>
  )
}

export default Aside