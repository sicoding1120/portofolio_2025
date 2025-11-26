'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import Marquee from 'react-fast-marquee'

gsap.registerPlugin(ScrollTrigger)

export default function BeforeAbout () {
  const [speed, setSpeed] = useState(30)
  const targetSpeed = useRef(30)
  const skewObj = useRef({ value: 0 })
  const containerRef = useRef<HTMLDivElement | null>(null)

  // SMOOTH SPEED (lerp)
  useEffect(() => {
    gsap.to(
      {},
      {
        duration: 0.1,
        repeat: -1,
        onUpdate: () => {
          setSpeed(prev => prev + (targetSpeed.current - prev) * 0.1)
        }
      }
    )
  }, [])

  useEffect(() => {
    if (!containerRef.current) return

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: self => {
        const v = self.getVelocity()
        const absV = Math.min(Math.abs(v), 1800)

        // 🔥 SPEED: MAX 80 (tidak pernah lewat 100)
        const next = absV / 100 // makin kecil divisor → makin lambat naiknya
        targetSpeed.current = Math.min(
          80, // max speed 80
          Math.max(10, next)
        ) // min speed 10

        // 🔥 ITALIC
        const targetSkew = v > 0 ? 20 : -20

        gsap.to(skewObj.current, {
          value: targetSkew,
          duration: 0.15,
          ease: 'power2.out',
          overwrite: true,
          onComplete: () => {
            // balik smooth ke 0
            gsap.to(skewObj.current, {
              value: 0,
              duration: 0.4,
              ease: 'power3.out'
            })
          }
        })
      }
    })
  }, [])

  return (
    <section
      ref={containerRef}
      className='w-full h-screen bg-[#eae3d1] relative flex flex-col gap-4 justify-center py-4 overflow-hidden'
    >
      {/* TOP */}
      <div className='w-full md:h-[20vh] h-[10vh] md:mt-0 mt-4 relative bottom-4'>
        <Marquee
          direction='right'
          speed={60}
          className='md:text-8xl text-7xl gap-8 w-full h-full -rotate-3 font-bold text-transparent'
          style={{
            WebkitTextStroke: '1px black',
            transform: `skewX(${skewObj.current.value}deg)`
          }}
        >
          ABOUT ME ABOUT ME ABOUT ME
        </Marquee>
      </div>

      <div className='w-full h-[60vh]'></div>

      {/* BOTTOM */}
      <div className='w-full h-[20vh] relative'>
        <Marquee
          direction='left'
          speed={60}
          className='text-8xl w-full h-full gap-8 -rotate-3 font-bold text-transparent'
          style={{
            WebkitTextStroke: '1px black',
            transform: `skewX(${skewObj.current.value}deg)`
          }}
        >
          ABOUT ME ABOUT ME ABOUT ME
        </Marquee>
      </div>
    </section>
  )
}
