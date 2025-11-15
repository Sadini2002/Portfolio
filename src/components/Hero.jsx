import React from 'react'
import { motion } from 'framer-motion'


export default function Hero() {
const words = ['Web Developer', 'Software Engineer', 'ICT Student']


return (
<section id="hero" className="h-screen flex items-center">
<div className="container flex flex-col md:flex-row items-center gap-10">
<motion.img
src="/src/assets/profile.jpg"
alt="Sadini"
className="w-44 h-44 rounded-full border-4 border-primary object-cover"
initial={{ opacity: 0, x: -40 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 1 }}
/>


<div>
<motion.h1 className="text-4xl md:text-5xl font-bold" initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}>
Hello, I'm <span className="text-primary">Sadini Nipunika</span>
</motion.h1>


<motion.p className="mt-3 text-lg text-muted-foreground max-w-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
ICT Student | Web & Software Developer | Tech Enthusiast
</motion.p>


<div className="mt-6 flex gap-3 items-center">
<a href="/src/assets/CV.pdf" download className="px-5 py-2 rounded-lg font-medium bg-primary text-black">Download CV</a>
<a href="#projects" className="text-sm hover:text-primary">View Projects →</a>
</div>
</div>


</div>
</section>
)
}