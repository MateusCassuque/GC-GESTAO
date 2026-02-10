'use client'
import { Search } from 'lucide-react'
import { Button } from '../ui/button'
import Link from 'next/link'

export const SearchFlotButton = () => {

  return (
    <>
      {/* <Button
      asChild
      className="fixed z-50 bottom-1/6 right-4 p-2 rounded-lg  shadow-lg transition-colors"
      
      variant={'outline'}
    >
    </Button> */}
      <Link href={'/projeto/search'} 
      className='fixed z-50 bottom-1/6 right-4 p-2 rounded-full  shadow-md bg-card transition-colors border'>
        <Search className='text-primary' size={35} />
      </Link>
    </>
  )
}
