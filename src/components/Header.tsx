import Link from "next/link";

export default function Header() {
	return (
		<div className="h-[40px] flex items-center justify-between px-5 border-b border-black/10 ">
			<div>LOGO  </div>
			<ul className="flex items-center gap-3">
				<li>
					<Link href="/">Home</Link>
				</li>
				<li>
					<Link href="/posts">Posts</Link>
				</li>
			</ul>
		</div>
	);
}
