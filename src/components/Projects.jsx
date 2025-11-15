import React from 'react'
import { motion } from 'framer-motion'


const projects = [
{
title: 'Library Management System',
desc: 'Console application for managing books, members, and issue/return functionality.',
tech: 'C#',
img: '/src/assets/project1.jpg'
},
{
title: 'Recipe Book Web App',
desc: 'Full-stack CRUD application for sharing and searching recipes.',
tech: 'MERN Stack',
img: '/src/assets/project2.jpg'
},
{
title: 'Genie Smart Assistant',
desc: 'IoT + AI assistant to control smart devices via voice commands.',
tech: 'Python, IoT',
img: '/src/assets/project3.jpg'
}
]


export default function Projects() {
return (
<div>
<h2 className="section-title text-3xl">Projects</h2>
<div className="mt-8 grid md:grid-cols-3 gap-6">
{projects.map((p, idx) => (
<motion.div key={p.title} className="card" data-aos="zoom-in" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: idx * 0.1 }}>
<img src={p.img} alt={p.title} className="w-full h-40 object-cover rounded-md" />
<h3 className="mt-3 font-semibold">{p.title}</h3>
<p className="text-sm mt-2 text-gray-300">{p.desc}</p>
<p className="mt-3 text-xs"><b>Tech:</b> {p.tech}</p>
</motion.div>
))}
</div>
</div>
)
}