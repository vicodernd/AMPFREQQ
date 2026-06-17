import useReveal from './hooks/useReveal.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import DemoVideo from './components/DemoVideo.jsx'
import Features from './components/Features.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import SocialProof from './components/SocialProof.jsx'
import Pricing from './components/Pricing.jsx'
import FinalCTA from './components/FinalCTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useReveal()
  return (
    <div className="grain relative min-h-screen">
      <Header />
      <main>
        <Hero />
        <DemoVideo />
        <Features />
        <HowItWorks />
        <SocialProof />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
