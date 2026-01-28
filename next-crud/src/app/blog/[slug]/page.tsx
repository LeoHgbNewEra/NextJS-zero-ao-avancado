import { PostType } from "@/interface/PostType";

interface Params {
  params: {
    slug: string;
  }
}

export default async function PostPage({params}: Params){
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${params.slug}`);

    if(!response.ok){
      return <p>Post not found.</p>;
    }

    const post = await response.json();
    
    return(
      <article>
        <h1>{post.title}</h1>
        <p>{post.body}</p>
      </article>
    )
  }