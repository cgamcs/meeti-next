"use client"

import Link from "next/link"

export default function ErrorPage({error} : {error: Error & {digest?: string}}) {
  return (
    <>
      <div className="flex flex-col w-full justify-center items-center">
        <p className="mt-10 text-4xl font-bold text-gray-500/90">{error.message}</p>
        <h2 className="text-lg font-bold text-gray-400">Hubo un error</h2>

        <Link 
        href="/dashboard/meetis" 
        className="mt-10 block lg:inline-block text-center bg-orange-500 hover:bg-orange-600 transition-colors text-xs lg:text-base text-white py-2 px-8 rounded-lg font-bold"
      >Volver a mis Meetis</Link>
      </div>
    </>
  )
}