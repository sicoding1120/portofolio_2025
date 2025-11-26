'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectHorizontal () {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!wrapperRef.current || !trackRef.current) return

    const wrapper = wrapperRef.current
    const track = trackRef.current

    const ctx = gsap.context(() => {
      const update = () => {
        const viewportWidth = window.innerWidth
        const contentWidth = track.scrollWidth

        // Hitung jarak geser horizontal
        const horizontalDistance = contentWidth - viewportWidth

        // Jika konten tidak lebih panjang → tidak perlu horizontal scroll
        if (horizontalDistance <= 0) return
        const isMobile = window.innerWidth <= 768

        // Tambahan scroll vertical pendek 20–30px
        const extraScroll = isMobile ? -4000 : -7000

        // Set tinggi wrapper
        wrapper.style.height = `${horizontalDistance + extraScroll}px`

        ScrollTrigger.killAll()

        gsap.to(track, {
          x: -horizontalDistance,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: '+=' + horizontalDistance, // Scroll hanya sejauh teks
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        })
      }

      update()
      window.addEventListener('resize', update)

      return () => {
        window.removeEventListener('resize', update)
      }
    })

    return () => ctx.revert()
  }, [])

  return (
    <section className='w-full bg-[#eae3d1] overflow-hidden'>
      <div ref={wrapperRef} className='relative w-full'>
        {/* Track yang digeser secara horizontal */}
        <div
          ref={trackRef}
          className='absolute top-0 left-0 flex items-center h-screen px-[5vw]'
          style={{ whiteSpace: 'nowrap' }}
        >
          <h1
            className='text-[56vw] md:text-[26vw] font-black uppercase text-transparent whitespace-nowrap'
            style={{ WebkitTextStroke: '2px black' }}
          >
            Portofolio Proyek Web dan Software Saya
          </h1>
        </div>
      </div>
      <div className='w-full h-screen bg-[#262626]'></div>
    </section>
  )
}
