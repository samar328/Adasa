import { useParams, Link } from 'react-router-dom';
import postsData from "../../data/PostsData.json";

export default function BlogDetails() {
  const { id } = useParams();

  const posts = Array.isArray(postsData) ? postsData : (postsData.posts || []);

  const post = posts.find((p) => String(p.id) === String(id));

  if (!post) {
    return (
      <div className="text-white text-center py-5" style={{ backgroundColor: '#0c0c0e', minHeight: '80vh' }}>
        <h2>المقال غير موجود!</h2>
        <Link to="/Blogs" className="btn text-white mt-3" style={{ backgroundColor: '#f95700' }}>
          العودة للماقالات
        </Link>
      </div>
    );
  }

  return (
    <div className="text-white py-5" style={{ backgroundColor: '#0c0c0e', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        
       
        <Link to="/blogs" className="text-secondary text-decoration-none mb-4 d-inline-block">
          ← العودة لكل المقالات
        </Link>

        
        <div className="d-flex align-items-center gap-2 mb-3" style={{ fontSize: '13px' }}>
          <span className="px-3 py-1 rounded-pill text-white" style={{ backgroundColor: '#f95700' }}>
            {post.category}
          </span>
          <span className="text-secondary">⏱ {post.readTime || '8 دقائق للقراءة'}</span>
          <span className="text-secondary">• {post.date}</span>
        </div>

        <h1 className="fw-bold text-white mb-4 display-5">{post.title}</h1>

        <div className="d-flex align-items-center gap-3 mb-4 pb-4 border-bottom" style={{ borderColor: '#27272a' }}>
          <img 
            src={post.author?.avatar || "https://i.pravatar.cc/100"} 
            alt={post.author?.name} 
            className="rounded-circle"
            style={{ width: '45px', height: '45px', objectFit: 'cover' }}
          />
          <div>
            <h6 className="m-0 fw-bold text-white">{post.author?.name}</h6>
            <small className="text-secondary">{post.author?.role || 'مصور ومحرر'}</small>
          </div>
        </div>

        <div className="rounded-4 overflow-hidden mb-5" style={{ maxHeight: '450px' }}>
          <img src={post.image} alt={post.title} className="w-100 h-100 object-fit-cover" />
        </div>

        <div className="lh-lg text-gray-300 fs-5">
          <p className="lead text-white mb-4">{post.excerpt || post.description}</p>
          <div>
            {post.content || "هذا النص يعرض المحتوى الكامل للمقال..."}
          </div>
        </div>

      </div>
    </div>
  );
}