"use client"
import { usePathname } from 'next/navigation'
import React from 'react'

export default function NotFound() {
	const pathname = usePathname();
	const productId = pathname.split("/")[2];
  return (
	<div>
	  <h1>product {productId} not found</h1>
	</div>
  )
}
