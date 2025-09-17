import { use } from "react"
import Post from "./post"

export default function Posts({postPromise}){
    const posts=use(postPromise)
    return(
        <div className='card'>
            <h2>All posts sre here : {posts.length}</h2>
            {
                posts.map(post=> <Post post={post}></Post>)
            }
        </div>
    )
}