import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Services } from './components/Services'
import { Process } from './components/Process'
import { Work } from './components/Work'
import { Testimonial } from './components/Testimonial'
import { Engagements } from './components/Engagements'
import { Faq } from './components/Faq'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <Process />
        <Work />
        <Testimonial />
        <Engagements />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
