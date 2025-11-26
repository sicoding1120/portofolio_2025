/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import ServiceCard from '@/components/card/serviceCard'
import BeforeAbout from '@/components/fragments/beforeAbout'
import HeroSection from '@/components/fragments/herosec'
import ProjectPage from '@/components/fragments/Proyek'
import { motion } from 'framer-motion'
import { Code } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Marquee from 'react-fast-marquee'
// import { useEffect, useRef, useState } from 'react'

// Variants biar rapi dan reusable
const fadeUp: any = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: 'easeOut' }
  }
})

export default function Home () {
  const items = [
    'Mobile Developer',
    'Fullstack Developer',
    'Website Developer',
    'Frontend Developer',
    'Technical Leader',
    'system Architecture'
  ]
  const interleaved = items.flatMap((item, idx) =>
    idx < items.length + 1
      ? [
          <span
            key={`t-${idx}`}
            className='text-white text-xl font-semibold tracking-wide'
          >
            {item}
          </span>,
          <Code
            key={`i-${idx}`}
            className='text-orange-500'
            width={20}
            height={20}
            aria-hidden
          />
        ]
      : [
          <span
            key={`t-${idx}`}
            className='text-white text-xl font-semibold tracking-wide'
          >
            {item}
          </span>
        ]
  )

  return (
    <main className='w-full h-full flex flex-col bg-[#eae3d1] '>
      {/* 🔹 HEADER */}
      <div className='fixed w-full md:h-20 h-18 flex justify-center items-center z-50'>
        <motion.div
          variants={fadeUp(0)}
          initial='hidden'
          animate='visible'
          className='w-4/5 rounded-full h-full relative top-4 bg-[#262626] md:px-6 px-4 py-2 flex justify-between items-center gap-8'
        >
          {/* LOGO */}
          <motion.div
            variants={fadeUp(0.2)}
            initial='hidden'
            animate='visible'
            className='w-1/4 flex items-end gap-1 pl-4'
          >
            <Image
              src={'/logo.png'}
              alt='logo'
              width={300}
              height={300}
              className='md:w-12 md:h-12 w-8 h-8'
            />
          </motion.div>

          {/* NAVBAR */}
          <nav className=' hidden w-3/4 text-[#eae3d1] h-full md:flex justify-center items-center gap-8 capitalize'>
            {['Beranda', 'Tentang Saya',"Pengalaman", 'Skill', 'Proyek', 'Kontak'].map(
              (item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp(0.3 + i * 0.1)}
                  initial='hidden'
                  animate='visible'
                >
                  <Link href='/'>{item}</Link>
                </motion.div>
              )
            )}
          </nav>

          {/* BUTTON */}
          <motion.div
            variants={fadeUp(0.9)}
            initial='hidden'
            animate='visible'
            className='w-1/4 hidden h-full px-4 md:flex justify-end items-center'
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='w-2/3 py-3 text-white text-sm cursor-pointer rounded-full bg-linear-to-r from-[#e83725] to-[#f9a825] bg-size-[200%_200%] bg-left transition-all hover:bg-position-[right_center]'
            >
              Download CV
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
      {/* 🔹 HERO SECTION */}
      <HeroSection />
      <section className='w-full h-24 bg-black flex justify-center items-center overflow-hidden'>
        <Marquee gradient={false} speed={80} pauseOnHover={true} autoFill>
          {/* Use padding for edge spacing so loop doesn't stack icons */}
          <div className='flex items-center gap-14 px-12'>{interleaved}</div>
        </Marquee>
      </section>
      <BeforeAbout />
      <section className='w-[98%] h-screen mt-24 bg-[#262626] rounded-4xl mx-auto'></section>
      {/* <section className='w-full h-screen flex flex-col gap-4 mt-24'>
        <div className='w-full md:h-[20vh] h-[10vh] md:mt-0 mt-4 relative bottom-4'>
  <Marquee
    direction='right'
    speed={60}
    className='md:text-8xl  gap-4 text-7xl w-full h-full font-bold text-transparent'
    style={{
      WebkitTextStroke: '1px black',
      // transform: `skewX(${skewObj.current.value}deg)`
    }}
  >
    PROYEK PROYEK PROYEK PROYEK
  </Marquee>
</div>

      </section> */}

      <ProjectPage />
      
    </main>
  )
}
