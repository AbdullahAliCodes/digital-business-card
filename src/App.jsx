import './App.css'
import headshot from "./assets/abdullah-ali-headshot.jpeg"
import Info from "./components/info.jsx"
import About from "./components/about.jsx"
import Interests from "./components/interests.jsx"
import Footer from "./components/footer.jsx"

function App() {
  return (
    <div className="app-container">
      <img src={headshot} alt="Abdullah Ali" className="profile-image" />
      <Info />
      <About />
      <Interests />
      <Footer />
    </div>
  )
}

export default App
