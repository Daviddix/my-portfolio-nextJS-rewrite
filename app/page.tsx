import About from '@/components/About/About'
import Contact from '@/components/Contact/Contact'
import Hero from '@/components/Hero/Hero'
import Projects from '@/components/Projects/Projects'
import Stack from '@/components/Stack/Stack'
import React from 'react'

function page() {
  return (
    <>
      <Hero />
      <Stack />
      <Projects />
      <About />
      <Contact />
    </>
  )
}

export default page