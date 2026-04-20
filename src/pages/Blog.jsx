import React, { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart, FaComment, FaShoppingBag, FaTrash } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import '../components/skeleton/skeleton.css';
import './Blog.css';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of Electric Vehicles',
    excerpt: 'Electric cars are not just a trend, they are the future of sustainable transportation...',
    content: 'Full article about EV technology and how it is changing the world. Charging infrastructure is improving globally...',
    author: 'Admin',
    date: 'April 15, 2026',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800',
    relatedProductId: 1,
  },
  {
    id: 2,
    title: 'Top 10 Gadgets for Your Smart Home',
    excerpt: 'Make your life easier with these essential smart home devices that everyone should have...',
    content: 'Smart lighting, automated security cameras, and intelligent climate control are just the beginning...',
    author: 'John Doe',
    date: 'April 18, 2026',
    image: 'https://images.unsplash.com/photo-1558002038-103792e37934?auto=format&fit=crop&q=80&w=800',
    relatedProductId: 5,
  },
  {
    id: 3,
    title: 'Renewable Energy: Solar vs Wind',
    excerpt: 'A comprehensive comparison between solar and wind energy for residential use...',
    content: 'Choosing the right renewable energy source depends on your location and average wind speeds...',
    author: 'Sara Smith',
    date: 'April 20, 2026',
    image: 'https://images.unsplash.com/photo-1509391366360-155fc58631d1?auto=format&fit=crop&q=80&w=800',
    relatedProductId: 10,
  }
];

const Blog = () => {
  const { addToCart } = useCart();
  const [likes, setLikes] = useState({});
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState({});
  const [posts, setPosts] = useState(blogPosts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch product images for blog posts
    Promise.all(
      blogPosts.map((post) =>
        fetch(`https://dummyjson.com/products/${post.relatedProductId}`)
          .then((res) => res.json())
          .then((data) => ({ ...post, image: data.thumbnail }))
      )
    ).then((updatedPosts) => {
      setPosts(updatedPosts);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const savedLikes = localStorage.getItem('blogLikes');
    const savedComments = localStorage.getItem('blogComments');
    if (savedLikes) setLikes(JSON.parse(savedLikes));
    if (savedComments) setComments(JSON.parse(savedComments));
  }, []);

  const handleLike = (id) => {
    const updated = { ...likes, [id]: !likes[id] };
    setLikes(updated);
    localStorage.setItem('blogLikes', JSON.stringify(updated));
  };

  const handleCommentSubmit = (id) => {
    if (!newComment[id]) return;
    const postComments = comments[id] || [];
    const updatedPostComments = [...postComments, { text: newComment[id], date: new Date().toLocaleDateString() }];
    const updated = { ...comments, [id]: updatedPostComments };
    setComments(updated);
    localStorage.setItem('blogComments', JSON.stringify(updated));
    setNewComment({ ...newComment, [id]: '' });
  };

  const handleDeleteComment = (postId, commentIndex) => {
    const postComments = comments[postId] || [];
    const updatedPostComments = postComments.filter((_, index) => index !== commentIndex);
    const updated = { ...comments, [postId]: updatedPostComments };
    setComments(updated);
    localStorage.setItem('blogComments', JSON.stringify(updated));
  };

  return (
    <div className="blog_page container">
      <h1 className="page_title">Our <span>Blog</span></h1>
      <div className="blog_list">
        {loading
          ? Array.from({ length: 3 }).map((_, idx) => (
              <div key={`sk-${idx}`} className="blog_card" style={{ padding: '20px' }}>
                <div className="skeleton" style={{ height: '300px', width: '100%', borderRadius: '10px' }}></div>
                <div className="blog_content" style={{ marginTop: '20px' }}>
                  <div className="skeleton skeleton_text short"></div>
                  <div className="skeleton skeleton_title_large" style={{ marginTop: '10px' }}></div>
                  <div className="skeleton skeleton_desc_line" style={{ marginTop: '10px' }}></div>
                  <div className="skeleton skeleton_desc_line" style={{ marginTop: '10px' }}></div>
                </div>
              </div>
            ))
          : posts.map((post) => (
          <div key={post.id} className="blog_card">
            <div className="blog_img">
              <img src={post.image} alt={post.title} />
            </div>
            <div className="blog_content">
              <div className="blog_meta">
                <span>By {post.author}</span>
                <span>{post.date}</span>
              </div>
              <h2>{post.title}</h2>
              <p>{post.excerpt}</p>
              
              <div className="blog_actions">
                <button onClick={() => handleLike(post.id)} className={likes[post.id] ? 'active' : ''}>
                  {likes[post.id] ? <FaHeart /> : <FaRegHeart />} Like
                </button>
                <button onClick={() => {
                   fetch(`https://dummyjson.com/products/${post.relatedProductId}`)
                   .then(res => res.json())
                   .then(data => addToCart(data))
                   alert('Related product added to cart!');
                }}>
                  <FaShoppingBag /> Buy Relevant Product
                </button>
              </div>

              <div className="comments_section">
                <h3>Comments ({comments[post.id]?.length || 0})</h3>
                <div className="comments_list">
                  {comments[post.id]?.map((c, i) => (
                    <div key={i} className="comment_item" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <p>{c.text}</p>
                        <span>{c.date}</span>
                      </div>
                      <button 
                        onClick={() => handleDeleteComment(post.id, i)}
                        style={{ color: 'red', background: 'none', border: 'none', cursor: 'pointer' }}
                        title="Delete Comment"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="add_comment">
                  <input
                    type="text"
                    placeholder="Write a comment..."
                    value={newComment[post.id] || ''}
                    onChange={(e) => setNewComment({ ...newComment, [post.id]: e.target.value })}
                  />
                  <button onClick={() => handleCommentSubmit(post.id)}><FaComment /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
