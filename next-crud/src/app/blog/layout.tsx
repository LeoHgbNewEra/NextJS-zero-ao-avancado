export default function BlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <section>
            <h1>Blog</h1>
            <hr />
            {children}
        </section>
    );
}