import { LanguageProvider } from './i18n'
import { MotionProvider } from './motion'
import { useScrollReveals } from './hooks/useScrollReveals'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Schedule from './components/Schedule'
import PastJams from './components/PastJams'
import Footer from './components/Footer'
import FloatingShapes from './components/FloatingShapes'
import './styles.css'
import './poster.css'

function Site() {
  useScrollReveals()
  return <><FloatingShapes /><div className="site-content"><Navbar /><main id="main"><Hero /><About /><Schedule /><PastJams /></main><Footer /></div></>
}
export default function App() {
  return <LanguageProvider><MotionProvider><Site /></MotionProvider></LanguageProvider>
}
