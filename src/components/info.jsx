import emailIcon from "../assets/email.png"
import linkedinIcon from "../assets/linkedin-white.webp"

export default function Info() {
    return (
        <div className="info-section" >
            <h1>Abdullah Ali</h1>
            <p className="title">Aspiring Software Engineer</p>
            <p className="website">abdullahali.website</p>
            <div className="buttons-container">
                <a href="mailto:abdullahali.dullz@gmail.com" className="button button-email">
                    <img src={emailIcon} alt="Email" className="button-icon" />
                    Email
                </a>
                <a href="https://www.linkedin.com/in/abdullah-ali-31463783/" className="button button-linkedin">
                    <img src={linkedinIcon} alt="LinkedIn" className="button-icon" />
                    LinkedIn
                </a>
            </div>
        </div>
    )
}