import React from 'react'

export default async function Blog() {
  await new Promise((resolve)=>{
	setTimeout(()=>{
		resolve("intentional delay");
	},2000)
  },)
  return (
	<div>
	  <h1>Blog</h1>
	</div>
  )
}
