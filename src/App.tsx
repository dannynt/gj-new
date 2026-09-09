import { LanguageProvider } from './i18n'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Schedule from './components/Schedule'
import PastJams from './components/PastJams'
import Footer from './components/Footer'
import './styles.css'

export default function App() {
  return <LanguageProvider><Navbar /><main id="main"><Hero /><About /><Schedule /><PastJams /></main><Footer /></LanguageProvider>
}
