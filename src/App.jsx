import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Rooms from './components/Rooms'
import Amenities from './components/Amenities'
import Vibe from './components/Vibe'
import Gallery from './components/Gallery'
import Location from './components/Location'
import Reviews from './components/Reviews'
import BookCTA from './components/BookCTA'
import Footer from './components/Footer'
import ColorStripe from './components/ColorStripe'

export default function App() {
  return (
    <>
      <ColorStripe />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rooms />
        <Amenities />
        <Vibe />
        <Gallery />
        <Location />
        <Reviews />
        <BookCTA />
      </main>
      <Footer />
      <ColorStripe reverse />
    </>
  )
}
