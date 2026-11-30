"use client"

import { useEffect, useState } from "react"

export default function WebsiteCredit() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 100)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  if (!visible) return null

  return (
    <div className="fixed bottom-4 right-4 z-40 rounded-full border border-white/10 bg-neutral-950/90 px-3 py-2 text-xs text-neutral-300 shadow-lg backdrop-blur-sm">
      Website created by{" "}
      <a href="https://www.linkedin.com/in/vighnesh-reddy-satti-402172321/" target="_blank" rel="noopener noreferrer" className="text-[#ff8a4c] hover:underline">
        Vighnesh
      </a>
    </div>
  )
}
