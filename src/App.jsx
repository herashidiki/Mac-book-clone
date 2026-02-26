import React from 'react'
import NavBar from './component/Navbar'
import Hero from './component/Hero'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/all'
import ProductViewer from './component/ProductView'
import Showcase from './component/ShowCase'
import Performance from './component/Performance'
// import Features from './component/Feature'
import Highlights from './component/Highlight'
import Footer from './component/Footer'
import Features from './component/Feature'
gsap.registerPlugin(ScrollTrigger)
const App = () => {
  return (
<main>
<NavBar />
<Hero />
<ProductViewer />
<Showcase />
<Performance />
<Features />
<Highlights />
<Footer />
</main>  )
}

export default App