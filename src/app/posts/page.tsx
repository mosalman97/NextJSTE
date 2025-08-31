export default async function Page() {
	const response = await fetch("https://dummyjson.com/posts");
	const data = await response.json();
	return (
		<div className="pt-12 text-center">
			<h1 className="mb-4 text-3xl font-bold capitalize">POSTS</h1>
			<ul>
				{data.posts.map((post: { id: number; title: string }) => (
					<li key={post.id} className="mb-2">
						<a
							href={`/posts/${post.id}`}
							className="text-blue-500 hover:underline"
						>
							{post.title}
						</a>
					</li>
				))}
			</ul>
		</div>
	);
}
