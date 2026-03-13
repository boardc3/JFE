import { lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const About = lazy(() => import('./components/About'))
const Services = lazy(() => import('./components/Services'))
const Process = lazy(() => import('./components/Process'))
const Leadership = lazy(() => import('./components/Leadership'))
const Results = lazy(() => import('./components/Results'))
const CTA = lazy(() => import('./components/CTA'))
const Contact = lazy(() => import('./components/Contact'))
const Footer = lazy(() => import('./components/Footer'))

function SectionLoader() {
  return (
    <div className="flex items-center justify-center py-32">
      <div className="w-8 h-8 border-2 border-accent/20 border-t-accent rounded-full animate-spin" />
    </div>
  )
}

function App() {
  return (
    <>
      <Helmet>
        <title>Flyover Agency | Stop Selling. Start Storytelling.</title>
        <meta
          name="description"
          content="Flyover Agency — Bold strategy, fearless storytelling, and world-class marketing that drives measurable growth for brands nationwide. Marketing, Communications, PR, and Digital Strategy."
        />
        <link rel="canonical" href="https://flyoveragency.com" />
      </Helmet>

      <Navbar />

      <main>
        <Hero />

        <Suspense fallback={<SectionLoader />}>
          <About />
          <Services />
          <Process />
          <Leadership />
          <Results />
          <CTA />
          <Contact />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  )
}

export default App
