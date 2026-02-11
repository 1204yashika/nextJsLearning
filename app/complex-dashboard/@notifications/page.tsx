import Card from "@/app/Components/card";
import Link from "next/link";

export default function ComplexDashboardPage(){
	return (<Card>
		<div>Notifications</div>
		<div>
			<Link href='/complex-dashboard/archived'>Archived</Link>
		</div>
	</Card>)
}