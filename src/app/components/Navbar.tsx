import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className='bg-blue-400 text-white p-4 flex justify-center gap-4 font-bold'>
      <Link href="/"> Home </Link>
        <Link href="/about"> About</Link>
        <Link href="/contact"> Contact </Link>
    </div>
  )
}

export default Navbar
