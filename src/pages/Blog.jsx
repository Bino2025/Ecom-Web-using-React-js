const posts = [
  {
    id: 1,
    title: 'Building a Minimal Capsule Wardrobe',
    excerpt:
      'Streamline your closet with ten hardworking pieces that mix and match effortlessly.',
  },
  {
    id: 2,
    title: 'Behind the Seams: Meet Our Makers',
    excerpt:
      'Take a closer look at the family-owned workshops producing our signature staples.',
  },
  {
    id: 3,
    title: 'Fabric Care 101',
    excerpt:
      'Extend the life of your garments with these easy wash-day and storage tips.',
  },
]

const Blog = () => {
  return (
    <section className="blog-page">
      <header className="page-header">
        <h1>Journal</h1>
        <p className="muted">
          Inspiration, styling tips, and stories from the SHOPIFY community.
        </p>
      </header>

      <div className="blog-grid">
        {posts.map((post) => (
          <article key={post.id} className="blog-card">
            <p className="eyebrow">Insights</p>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
            <button className="link-button">Read story →</button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Blog

