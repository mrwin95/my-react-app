import { useAppSelector } from "../../hooks/hooks";
// import { Post } from "./postsSlice";

export const PostList = () => {
    const posts = useAppSelector(state => state.posts);

    const renderedPosts = posts.map(p => (
        <article className="" key={p.id}>
            <h2>{p.title}</h2>
            <p className="">
                {p.content}
            </p>
        </article>
    ));

    return (
        <section>
            {renderedPosts}
        </section>
    );
}