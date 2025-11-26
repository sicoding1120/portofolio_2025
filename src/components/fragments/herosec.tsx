/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from 'react'
import CircularText from '@/components/circulartext'
import { ArrowUpRight, Github, Instagram, Plus, Quote } from 'lucide-react'
import { TypeAnimation } from 'react-type-animation'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { motion } from 'framer-motion'

const fadeUp: any = (delay = 0) => ({
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: 'easeOut' }
  }
})
const HeroSection = () => {
  const [animationKey, setAnimationKey] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const textRef = useRef(null) as any

  const fullText =
    'yang membedakan kamu dengan yang lain adalah berpikir, orang lain bisa meniru perbuatan mu tapi tidak dengan isi pikiranmu, berkaryalah dengan ide mu!'

  const typeEffect = async () => {
    if (!textRef.current) return
    textRef.current.textContent = ''
    setIsTyping(true)

    // delay 2.1 detik sebelum ngetik
    await new Promise(resolve => setTimeout(resolve, 2100))

    for (let i = 0; i < fullText.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 20))
      textRef.current.textContent += fullText[i]
    }

    setIsTyping(false)
  }

  useEffect(() => {
    typeEffect()
  }, [animationKey])

  const handleReload = () => {
    setAnimationKey(prev => prev + 1)
  }
  return (
    <section className="w-full md:h-screen h-[200vh] bg-[url('/background/bg-home.jpg')] bg-cover bg-center bg-fixed flex justify-center items-end flex-col gap-2">
      <div className='w-full h-1/3 relative md:top-12 flex flex-col justify-end items-center'>
        <div className='w-full h-[75%] flex flex-col gap-4 justify-center items-center'>
          {/* Hallo Semuanya */}
          <motion.div
            variants={fadeUp(1)}
            initial='hidden'
            animate='visible'
            className='flex items-center gap-4'
          >
            <motion.span
              variants={fadeUp(1.1)}
              className='w-12 h-1 bg-[#f9a825] rounded-full'
            ></motion.span>
            <motion.h4
              variants={fadeUp(1.15)}
              className='capitalize text-white md:text-xl'
            >
              Hallo Semuanya!
            </motion.h4>
          </motion.div>

          {/* Nama */}
          <motion.h1
            variants={fadeUp(1.3)}
            initial='hidden'
            animate='visible'
            className='md:text-6xl text-3xl font-semibold relative'
          >
            Aku{' '}
            <motion.span
              variants={fadeUp(1.4)}
              className='text-white italic relative inline-block'
            >
              <TypeAnimation
                sequence={[
                  'Daffa Hafizh Firdaus',
                  2000,
                  'Fullstack Developer',
                  2000,
                  'Technical Leader',
                  2000,
                  'Frontend Developer',
                  2000,
                  'Backend Developer',
                  2000
                ]}
                wrapper='span'
                speed={50}
                repeat={Infinity}
              />
            </motion.span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeUp(1.6)}
            initial='hidden'
            animate='visible'
            className='text-white md:text-md text-sm'
          >
            Siswa di SMK MadinatulQuran
          </motion.p>

          {/* Circular Text */}
          <motion.div
            variants={fadeUp(2)}
            initial='hidden'
            animate='visible'
            className='absolute md:right-32 md:top-[20%] bottom-[-10%] left-[70%] md:hidden block'
          >
            <CircularText
              text='HIRE ME • HIRE ME • HIRE ME •'
              size={100}
              radius={30}
              fontSize={19}
              color='#000'
              centerColor='#f9a825'
              rotate
            />
          </motion.div>
          <motion.div
            variants={fadeUp(2)}
            initial='hidden'
            animate='visible'
            className='absolute right-32 top-[20%] md:block hidden'
          >
            <CircularText
              text='HIRE ME • HIRE ME • HIRE ME •'
              size={200}
              radius={70}
              fontSize={30}
              color='#000'
              centerColor='#f9a825'
              rotate
            />
          </motion.div>
        </div>
      </div>

      {/* 🔹 BAGIAN BAWAH HERO */}
      <div className='w-full md:h-2/3 h-full flex md:flex-row flex-col-reverse justify-center items-center gap-4 md:pt-4'>
        {/* KIRI */}
        <motion.div
          variants={fadeUp(2.6)}
          initial='hidden'
          animate='visible'
          className='md:w-1/3 w-full  flex md:hidden flex-col gap-4 pb-12'
        >
          {/* TAG */}
          <div className='w-full md:h-1/2 hidden  md:flex flex-col items-end justify-end py-2 space-y-3 gap-4 px-12'>
            {[
              ['App Design', 'System Analytics'],
              ['+Mobile App Design'],
              ['System Architecture', 'Website Development']
            ].map((row, rowIndex) => (
              <motion.div
                key={rowIndex}
                variants={fadeUp(2.8 + rowIndex * 0.2)}
                initial='hidden'
                animate='visible'
                className='flex gap-4 items-center'
              >
                {row.map((item, i) =>
                  item.startsWith('+') ? (
                    <div key={i}>
                      <motion.span
                        key='plus'
                        variants={fadeUp(2.9)}
                        className='w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm'
                      >
                        <Plus size={16} />
                      </motion.span>
                      <motion.span
                        key='label'
                        variants={fadeUp(3)}
                        className='bg-black text-white px-4 py-2 rounded-full text-sm font-medium'
                      >
                        {item.replace('+', '')}
                      </motion.span>
                    </div>
                  ) : (
                    <motion.span
                      key={i}
                      variants={fadeUp(3 + i * 0.1)}
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        i % 2 === 0
                          ? 'bg-black text-white'
                          : 'bg-orange-500 text-white'
                      }`}
                    >
                      {item}
                    </motion.span>
                  )
                )}
              </motion.div>
            ))}
          </div>

          {/* SOSMED */}
          <motion.div
            variants={fadeUp(3.5)}
            initial='hidden'
            animate='visible'
            className='w-full md:h-1/2 flex justify-center items-center'
          >
            <div className='flex flex-col gap-4 px-12 justify-center  items-center'>
              <motion.p
                variants={fadeUp(3.6)}
                className='text-xl font-semibold text-gray-600'
              >
                Ayo Berteman!
              </motion.p>
              <div className='flex gap-4'>
                {[Instagram, Github].map((Icon, i) => (
                  <motion.button
                    key={i}
                    variants={fadeUp(3.7 + i * 0.1)}
                    whileHover={{ scale: 1.1 }}
                    className='w-12 h-12 rounded-xl bg-white flex justify-center items-center'
                  >
                    <Icon size={24} />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          key={animationKey} // re-mount semua saat reload
          variants={fadeUp(0.2)}
          initial='hidden'
          animate='visible'
          className='md:w-1/3 w-full flex flex-col justify-center items-center gap-4'
        >
          {/* Bagian Quote + Text */}
          <motion.div
            className='w-full h-1/2 flex flex-col justify-center gap-4 px-12 py-8'
            variants={fadeUp(0.4)}
          >
            <motion.div variants={fadeUp(0.6)}>
              <Quote
                size={48}
                className='rotate-180 fill-[#f9a825] stroke-[#f9a825]'
              />
            </motion.div>

            <motion.div
              className='md:w-5/6 cursor-pointer'
              onClick={handleReload}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <p
                ref={textRef}
                className='text-md leading-relaxed inline text-white md:text-slate-700 font-semibold'
              ></p>
              {isTyping && (
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ repeat: Infinity, duration: 0.8 }}
                  className='inline-block w-[6px] bg-black ml-[2px]'
                />
              )}
            </motion.div>
          </motion.div>

          {/* Bagian Avatar + Label */}
          <motion.div
            className='w-full md:h-1/2 flex flex-col gap-2 justify-start md:items-start items-center px-12 py-6'
            variants={fadeUp(0.8)}
          >
            <motion.div
              className='ring-0 flex -space-x-4'
              variants={fadeUp(1.0)}
            >
              {[
                'bang_naufal',
                'qoy',
                'fawwaz',
                'ibra',
                'radis',
                'bang_syafiq'
              ].map((name, i) => (
                <motion.div
                  key={name}
                  variants={fadeUp(1.1 + i * 0.1)}
                  className='w-12 h-12'
                >
                  <Avatar className='w-12 h-12'>
                    <AvatarImage src={`/friends/${name}.jpg`} alt={name} />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </motion.div>
              ))}
            </motion.div>

            <motion.div className='flex flex-col gap-1' variants={fadeUp(1.8)}>
              <h4 className='text-lg font-semibold '>
                <span className='md:text-[#df3326] text-white text-4xl font-bold'>
                  20+
                </span>{' '}
                Teman Coding
              </h4>
              <p className='md:text-slate-600 text-white md:text-md text-sm'>
                dari seluruh indonesia
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
        {/* TENGAH */}
        <motion.div
          variants={fadeUp(2.2)}
          initial='hidden'
          animate='visible'
          className="md:w-1/3 w-[95%] h-full bg-[url('/dafizh.png')] bg-no-repeat bg-top flex justify-center items-end pb-12"
        >
          <motion.div
            variants={fadeUp(2.3)}
            className='w-[95%] h-16 rounded-full bg-white gap-2 flex justify-center items-center p-1'
          >
            <motion.div
              variants={fadeUp(2.4)}
              whileHover={{ scale: 0.95 }}
              className='w-1/2 rounded-full h-full bg-black flex items-center justify-center gap-2 text-xl text-white cursor-pointer transition-all'
            >
              Portofolio{' '}
              <motion.span
                variants={fadeUp(2.45)}
                className='w-9 h-9 rounded-full bg-[#f9a825] flex justify-center items-center'
              >
                <ArrowUpRight />
              </motion.span>
            </motion.div>

            <motion.div
              variants={fadeUp(2.5)}
              whileHover={{ backgroundColor: '#000', color: '#fff' }}
              className='w-1/2 rounded-full h-full border-3 border-black flex justify-center items-center transition-all cursor-pointer'
            >
              <h3 className='text-2xl font-semibold'>Hire Me</h3>
            </motion.div>
          </motion.div>
        </motion.div>
        {/* KANAN */}
        <motion.div
          variants={fadeUp(2.6)}
          initial='hidden'
          animate='visible'
          className='md:w-1/3 w-full h-full md:flex hidden flex-col gap-4 pt-6'
        >
          {/* TAG */}
          <div className='w-full h-1/2 flex flex-col items-end justify-end py-2 space-y-3 gap-4 px-12'>
            {[
              ['App Design', 'System Analytics'],
              ['+Mobile App Design'],
              ['System Architecture', 'Website Development']
            ].map((row, rowIndex) => (
              <motion.div
                key={rowIndex}
                variants={fadeUp(2.8 + rowIndex * 0.2)}
                initial='hidden'
                animate='visible'
                className='flex gap-4 items-center'
              >
                {row.map((item, i) =>
                  item.startsWith('+') ? (
                    <div key={ i}>
                      <motion.span
                        key='plus'
                        variants={fadeUp(2.9)}
                        className='w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm'
                      >
                        <Plus size={16} />
                      </motion.span>
                      <motion.span
                        key='label'
                        variants={fadeUp(3)}
                        className='bg-black text-white px-4 py-2 rounded-full text-sm font-medium'
                      >
                        {item.replace('+', '')}
                      </motion.span>
                    </div>
                  ) : (
                    <motion.span
                      key={i}
                      variants={fadeUp(3 + i * 0.1)}
                      className={`px-4 py-2 rounded-full text-sm font-medium ${
                        i % 2 === 0
                          ? 'bg-black text-white'
                          : 'bg-orange-500 text-white'
                      }`}
                    >
                      {item}
                    </motion.span>
                  )
                )}
              </motion.div>
            ))}
          </div>

          {/* SOSMED */}
          <motion.div
            variants={fadeUp(3.5)}
            initial='hidden'
            animate='visible'
            className='w-full h-1/2 flex justify-end items-center'
          >
            <div className='flex flex-col gap-4 px-12'>
              <motion.p
                variants={fadeUp(3.6)}
                className='text-xl font-semibold text-gray-600'
              >
                Ayo Berteman!
              </motion.p>
              <div className='flex gap-4'>
                {[Instagram, Github].map((Icon, i) => (
                  <motion.button
                    key={i}
                    variants={fadeUp(3.7 + i * 0.1)}
                    whileHover={{ scale: 1.1 }}
                    className='w-12 h-12 rounded-xl bg-white flex justify-center items-center'
                  >
                    <Icon size={24} />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
