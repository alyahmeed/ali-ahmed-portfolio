import { useEffect, useRef } from 'react'
import Nav from '../components/site/Nav'
import Poster from '../components/site/Poster'
import Hero from '../components/site/Hero'
import Shelf from '../components/site/Shelf'
import CatView from '../components/site/CatView'
import Footer from '../components/site/Footer'
import { shelfOrder } from '../data/portfolio'
import type { ShelfKey } from '../data/portfolio'
import { useHash } from '../lib/useHash'
import { useReveal } from '../lib/useReveal'
import Backdrop from '../components/site/Backdrop'
import Cursor from '../components/site/Cursor'

export default function Home() {
  const hash = useHash()
  const cat = (shelfOrder as readonly string[]).includes(hash) ? (hash as ShelfKey) : null
  const wasCat = useRef(false)
  useReveal(cat)

  // Hash routing as in the reference: #editing / #social / #print open a category
  // page; any other hash scrolls to its section on the home page.
  useEffect(() => {
    if (cat) window.scrollTo(0, 0)
    else {
      const target = hash && document.getElementById(hash)
      if (target) target.scrollIntoView()
      else if (wasCat.current) window.scrollTo(0, 0)
    }
    wasCat.current = !!cat
  }, [cat, hash])

  return (
    <div className="wrap">
      <Backdrop />
      <Nav />
      {cat ? (
        <CatView key={cat} k={cat} />
      ) : (
        <>
          <Poster />
          <Hero />
          <Shelf />
        </>
      )}
      <Footer />
      <Cursor />
    </div>
  )
}
