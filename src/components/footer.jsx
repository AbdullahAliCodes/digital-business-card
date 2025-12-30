import githubLogo from "../assets/github.png"
import linkedinLogo from "../assets/linkedin.png"
import instagramLogo from "../assets/instagram.jpg"

export default function Footer() {
    return (
        <div className="footer-section">
            <a href="https://github.com/your-username" target="_blank" className="github-link rounded-logo">
                <img src={githubLogo} alt="GitHub"/>
            </a>
            <a href="https://www.linkedin.com/in/abdullah-ali-31463783/" target="_blank" className="rounded-logo">
                <img src={linkedinLogo} alt="LinkedIn"/>
            </a>
            <a href="https://www.instagram.com/uncledullaz/" target="_blank" className="rounded-logo">
                <img src={instagramLogo} alt="Instagram"/>
            </a>    
        </div>

    )
}