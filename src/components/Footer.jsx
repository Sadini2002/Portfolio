import React from 'react'


export default function Footer() {
return (
<footer className="py-8 mt-12 text-center text-sm text-gray-400">
<div className="container">
<p>&copy; {new Date().getFullYear()} Sadini Nipunika. All rights reserved.</p>
<p className="mt-2">
<a href="https://github.com/sadini2002" target="_blank" rel="noreferrer">GitHub</a> |
<a className="ml-2" href="https://linkedin.com/in/sadininipunika" target="_blank" rel="noreferrer">LinkedIn</a>
</p>
</div>
</footer>
)
}