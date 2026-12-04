import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Schedule from './components/Schedule'
import PastJams from './components/PastJams'
import Footer from './components/Footer'
import FloatingShapes, { BackgroundMotionButton } from './components/FloatingShapes'
import { MotionProvider } from './motion'
import './styles.css'

export default function App() {
  return (
    <MotionProvider>
      <FloatingShapes />
      <Navbar />
      <main id="main">
        <Hero />
        <div className="backdrop-controls wrap">
          <BackgroundMotionButton />
        </div>
        <About />
        <Schedule />
        <PastJams />
      </main>
      <Footer />
    </MotionProvider>
  )
}
