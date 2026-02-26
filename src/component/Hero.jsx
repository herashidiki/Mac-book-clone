import React, { useEffect } from 'react'
import { useRef } from 'react'

const Hero = () => {
    const Videoref = useRef();

    useEffect(() =>{
        if(Videoref.current) Videoref.current.playbackRate  = 2;
    })
  return (
    <section id='hero'>
  <div>
<h1>
    MacBook Pro
</h1>
<img src='/title.png'   alt='MacBook Title' />
<video  src='/videos/hero.mp4'    ref={Videoref}  autoPlay muted playsInline/>
            <button>Buy</button>

            <p>From $1599 or $133/mo for 12 months</p>


  </div>



    </section>
  )
}

export default Hero