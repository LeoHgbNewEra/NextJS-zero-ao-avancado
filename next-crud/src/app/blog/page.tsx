import { PostType } from '@/interface/PostType';
import Link from 'next/link';

function Post({ post }: { post: PostType }) {
    return (
        <li>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
        </li>
    );
}

export default async function BlogPage() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts: PostType[] = await response.json();

    return (
        <ul>
            {posts.map((post) => (
                <li key={post.id}>
                    <h2>
                        <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    </h2>
                    <p>{post.body}</p>
                </li>
            ))}
        </ul>
    );
}