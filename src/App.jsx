import Starfield from './components/Starfield'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Timeline from './components/Timeline'
import Project from './components/Project'
import Certificates from './components/Certificates'
import Recommendation from './components/Recommendation'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Starfield />
      <div className="relative z-10">
        <Nav />
        <Hero />
        <About />
        <Timeline />
        <Project />
        <Certificates />
        <Recommendation />
        <Footer />
      </div>
    </div>
  )
}
