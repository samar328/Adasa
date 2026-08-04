import { useState } from "react";
import { Link } from "react-router-dom";
import postsData from "../../data/PostsData.json";

export default function Blog() {
  const posts = Array.isArray(postsData) ? postsData : postsData.posts || [];

  // 1. States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("جميع المقالات");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

 
  const categories = ["جميع المقالات", "إضاءة", "بورتريه", "مناظر طبيعية", "تقنيات", "معدات"];

  
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "جميع المقالات" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (post.description && post.description.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);

  
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="text-white min-vh-100" style={{ backgroundColor: "#0c0c0e" }}>
      
      {/* Hero Section */}
      <section className="py-5 text-center border-bottom" style={{ borderColor: "#27272a" }}>
        <div className="container py-4">
          <div
            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
            style={{ backgroundColor: "#24160B", border: "1px solid #46240D", fontSize: "12px" }}
          >
            <span className="rounded-circle" style={{ width: "6px", height: "6px", backgroundColor: "#f95700" }}></span>
            <span className="text-secondary">مدونتنا</span>
          </div>

          <h1 className="display-4 fw-black text-white mb-3" style={{ fontWeight: 900 }}>
            استكشف <span style={{ color: "#f95700" }}>مقالاتنا</span>
          </h1>
          <p className="text-secondary mx-auto" style={{ maxWidth: "500px", fontSize: "14px" }}>
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      
      <section className="py-4 border-bottom" style={{ borderColor: "#18181b" }}>
        <div className="container">
          <div className="d-flex flex-column flex-column-reverse flex-md-row align-items-center justify-content-between gap-5">
             <div className="position-relative w-100" style={{ maxWidth: "320px" }}>
              <input
                type="text"
                placeholder="ابحث في المقالات..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="form-control rounded-pill text-white px-4 py-2 pe-5"
                style={{
                  backgroundColor: "#141416",
                  borderColor: "#27272a",
                  fontSize: "13px",
                }}
              />
              <span className="position-absolute top-50 s-0 translate-middle-y ms-3 text-secondary">
                🔍
              </span>
            </div>  

            <div className="d-flex align-items-center gap-2 overflow-auto w-100 py-1" style={{ whiteSpace: "nowrap" }}>
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setCurrentPage(1); 
                  }}
                  className="btn rounded-pill px-3 py-1.5 transition"
                  style={{
                    fontSize: "13px",
                    backgroundColor: selectedCategory === cat ? "#f95700" : "#141416",
                    color: selectedCategory === cat ? "#fff" : "#a1a1aa",
                    border: selectedCategory === cat ? "none" : "1px solid #27272a",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Posts Cards Grid */}
      <section className="py-5">
        <div className="container">
          
          <div className="d-flex align-items-center justify-content-between mb-4">
            <span className="text-secondary small">
              عرض <strong className="text-white">{filteredPosts.length}</strong> مقالات
            </span>
          </div>

          {currentPosts.length > 0 ? (
            <div className="row g-4">
              {currentPosts.map((post) => (
                <div key={post.id} className="col-12 col-md-6 col-lg-4">
                  <div
                    className="rounded-4 overflow-hidden border h-100 d-flex flex-column"
                    style={{ backgroundColor: "#141416", borderColor: "#27272a" }}
                  >
                    <div className="position-relative" style={{ height: "200px" }}>
                      <span
                        className="position-absolute top-0 s-2 m-3 px-3 py-1 rounded-pill text-white fw-semibold"
                        style={{ backgroundColor: "#18181b", fontSize: "11px", zIndex: 2 }}
                      >
                        {post.category}
                      </span>
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-100 h-100 object-fit-cover"
                      />
                    </div>

                    
                    <div className="p-4 d-flex flex-column grow">
                      <span className="text-secondary mb-2 d-block" style={{ fontSize: "11px" }}>
                        ⏱ {post.readTime || "7 دقائق للقراءة"} • {post.date}
                      </span>

                      <h5 className="fw-bold text-white mb-2 h6">{post.title}</h5>
                      <p className="text-secondary small mb-4 grow">
                        {post.excerpt || post.description}
                      </p>
                      <div
                        className="d-flex align-items-center justify-content-between pt-3 border-top mt-auto"
                        style={{ borderColor: "#27272a" }}
                      >
                        <div className="d-flex align-items-center gap-2">
                          <img
                            src={post.author?.avatar || "https://i.pravatar.cc/100"}
                            alt={post.author?.name}
                            className="rounded-circle"
                            style={{ width: "32px", height: "32px", objectFit: "cover" }}
                          />
                          <div>
                            <span className="d-block fw-semibold text-white" style={{ fontSize: "11px" }}>
                              {post.author?.name}
                            </span>
                            <span className="d-block text-secondary" style={{ fontSize: "9px" }}>
                              {post.author?.role || "مصور"}
                            </span>
                          </div>
                        </div>

                        <Link
                          to={`/Blog/${post.id}`}
                          className="rounded-circle d-flex align-items-center justify-content-center text-white text-decoration-none"
                          style={{
                            width: "32px",
                            height: "32px",
                            backgroundColor: "#f95700",
                          }}
                        >
                          ←
                        </Link>
                      </div>

                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <p className="text-secondary fs-5">لا توجد مقالات تطابق بحثك.</p>
            </div>
          )}

          
          {totalPages > 1 && (
            <div className="d-flex flex-column align-items-center gap-2 mt-5">
              <div className="d-flex align-items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="btn text-white rounded-3 px-3 py-1"
                  style={{ backgroundColor: "#141416", border: "1px solid #27272a", opacity: currentPage === 1 ? 0.5 : 1 }}
                >
                  ‹
                </button>

                {[...Array(totalPages)].map((_, index) => {
                  const pageNum = index + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className="btn rounded-3 px-3 py-1 fw-bold"
                      style={{
                        backgroundColor: currentPage === pageNum ? "#f95700" : "#141416",
                        color: "#fff",
                        border: "1px solid #27272a",
                      }}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="btn text-white rounded-3 px-3 py-1"
                  style={{ backgroundColor: "#141416", border: "1px solid #27272a", opacity: currentPage === totalPages ? 0.5 : 1 }}
                >
                  ›
                </button>
              </div>

              <span className="text-secondary small mt-1" style={{ fontSize: "12px" }}>
                صفحة {currentPage} من {totalPages}
              </span>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}