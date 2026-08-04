import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <div className="bg-[#18181b] rounded-2xl overflow-hidden border border-gray-800/80 hover:border-gray-700 transition flex flex-col justify-between">
      <div>
        {/* صورة المقال والـ Badge */}
        <div className="relative h-48 w-full overflow-hidden">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <span className="absolute top-3 right-3 bg-black/70 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full border border-gray-700">
            {post.category}
          </span>
        </div>

        {/* المحتوى */}
        <div className="p-5">
          <div className="text-xs text-gray-400 mb-2 flex items-center gap-2">
            <span>⏱️ {post.readTime} دقائق للقراءة</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
          
          <h3 className="text-white text-lg font-bold mb-2 line-clamp-2 hover:text-[#f95700] transition">
            {post.title}
          </h3>
          
          <p className="text-gray-400 text-sm line-clamp-2 mb-4">
            {post.description}
          </p>
        </div>
      </div>

      <div className="p-5 pt-0 flex items-center justify-between border-t border-gray-800/50 mt-2">
        <div className="flex items-center gap-2 mt-3">
          <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover" />
          <div>
            <div className="text-white text-xs font-semibold">{post.author.name}</div>
            <div className="text-gray-500 text-[10px]">{post.author.role}</div>
          </div>
        </div>

        <Link 
          to={`/Blog/${post.id}`} 
          className="w-8 h-8 rounded-full bg-[#27272a] hover:bg-[#f95700] text-white flex items-center justify-center transition mt-3"
        >
          ←
        </Link>
      </div>
    </div>
  );
}