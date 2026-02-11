import { notFound, redirect } from 'next/navigation';
import { Metadata } from 'next';
type prop = {
  params: Promise<{productid: string}>
}
const getRandomInt= (count: number)=>{
  return Math.floor(Math.random()*count);
}
export const generateMetadata = async ({params}: prop ) : Promise<Metadata> => {
  const id = (await params).productid;
  return {
    title: `Product ${id}`,
    
  }
}
export const getRandInt = (count: number)=>{
  return Math.floor(Math.random()*count); 
}
export default async function ProductDetails({params} : prop){
  // console.log("params", await params);
  const random = getRandomInt(2);
  console.log("random", random);
  if(random==1){
    throw new Error("Error occured");
  }
  const productid = (await params).productid;
  if(productid>"1000"){
	 notFound()
  }
  return (
	<div>
	  <h1>Product {productid} Details page</h1>
	</div>
  )
}
