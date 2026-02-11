"use client"
import { useRouter } from "next/navigation";
import { startTransition } from "react";
const ErrorBoundry = ({error, reset}:{error:Error, reset:()=>void}) => {
	const router = useRouter();
	const reload = ()=>{
		startTransition(()=>{
			router.refresh();
			reset();
		})
	}
  return (
	<div>
	  {error.message}
	  <button onClick={reload} className="border p-2 m-2 rounded-2xl cursor-pointer">Reset</button>
	</div>
  )
}

export default ErrorBoundry;
