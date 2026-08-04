import { Link } from "react-router-dom";
import postsData from "../../data/PostsData.json";

 export default function Home() {
  const posts = Array.isArray(postsData) ? postsData : postsData.posts || [];

  const featuredPosts = posts.filter(
    (post) => post.featured || post.isFeatured,
  );
  
  
  const latestPosts = posts.filter((post) => post.id >= 4).slice(0, 3);

  return (
    <div className="text-white" style={{ backgroundColor: "#0c0c0e" }}>
      <section
        className="py-5 text-center position-relative overflow-hidden"
        style={{ minHeight: "80vh" }}
      >
        <div className="container py-4">
          <div
            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4"
            style={{
              backgroundColor: "#24160B",
              border: "1px solid #46240D",
              fontSize: "12px",
            }}
          >
            <span
              className="rounded-circle"
              style={{
                width: "5px",
                height: "5px",
                backgroundColor: "#f95700",
              }}
            ></span>
            <span
              className="rounded-circle"
              style={{
                width: "6px",
                height: "6px",
                backgroundColor: "#f95700",
              }}
            ></span>
            <span className="text-gray-300">مرحباً بك في عدسة</span>
          </div>

          <h1
            className="fw-black text-white display-3 mb-4"
            style={{ fontWeight: 900, lineHeight: 1.2 }}
          >
            اكتشف <span style={{ color: "#f95700" }}>فن</span> <br />
            التصوير الفوتوغرافي
          </h1>

          <p
            className="text-secondary fs-6 mx-auto mb-5"
            style={{ maxWidth: "580px" }}
          >
            انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
          </p>

          <div className="d-flex align-items-center justify-content-center gap-3 mb-5">
            <Link
              to="/Blog"
              className="btn text-white fw-bold rounded-pill px-4 py-2.5"
              style={{ backgroundColor: "#f95700", fontSize: "14px" }}
            >
              استكشف المقالات ←
            </Link>
            <Link
            to='/About'
              className="btn text-white rounded-pill px-4 py-2.5"
              style={{
                backgroundColor: "#18181b",
                border: "1px solid #27272a",
                fontSize: "14px",
              }}
            >
              اعرف المزيد ⓘ
            </Link>
          </div>

         
          <div
            className="row g-3 justify-content-center mt-4"
            style={{ maxWidth: "600px", margin: "0 auto" }}
          >
            <div className="col-6 col-md-3">
              <div
                className="p-2 rounded-4"
                style={{
                  backgroundColor: "#141416",
                  border: "1px solid #27272a",
                }}
              >
                <span className="fs-5 d-block mb-1 text-amber-600">📄</span>
                <h4 className="fw-bold m-0 fs-3 text-orange-custom">+50</h4>
                <small className="text-secondary" style={{ fontSize: "14px" }}>
                  مقالة
                </small>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div
                className="p-2 rounded-4"
                style={{
                  backgroundColor: "#141416",
                  border: "1px solid #27272a",
                }}
              >
                <span className="fs-5 d-block mb-1">👥</span>
                <h4 className="fw-bold m-0 text-orange-custom">+10ألف</h4>
                <small className="text-gray-600" style={{ fontSize: "12px" }}>
                  قارئ
                </small>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div
                className="p-2 rounded-4"
                style={{
                  backgroundColor: "#141416",
                  border: "1px solid #27272a",
                }}
              >
                <span className="fs-5 d-block mb-1">📁</span>
                <h4 className="fw-bold m-0 text-orange-custom">4</h4>
                <small className="text-secondary" style={{ fontSize: "11px" }}>
                  تصنيفات
                </small>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div
                className="p-2 rounded-4"
                style={{
                  backgroundColor: "#141416",
                  border: "1px solid #27272a",
                }}
              >
                <span className="fs-5 d-block mb-1">✍️</span>
                <h4 className="fw-bold m-0 text-orange-custom">6</h4>
                <small className="text-secondary" style={{ fontSize: "11px" }}>
                  كاتب
                </small>
              </div>
            </div>
          </div>
        </div>
      </section>

    
      <section className="py-5">
        <div className="container">
          <div className="d-flex  align-items-center justify-content-between mb-4">
            <div>
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-4"
                style={{
                  backgroundColor: "#24160B",
                  border: "1px solid #46240D",
                  fontSize: "12px",
                }}
              >
                <span
                  className="rounded-circle"
                  style={{
                    width: "5px",
                    height: "5px",
                    backgroundColor: "#f95700",
                  }}
                ></span>
                <span
                  className="rounded-circle"
                  style={{
                    width: "6px",
                    height: "6px",
                    backgroundColor: "#f95700",
                  }}
                ></span>
                <span className="text-gray-300">مميز</span>
              </div>
              <h2 className="section-title">مقالات مختارة</h2>
              <p className="text-secondary small m-0 mt-1">
                محتوى منتقى لبدء رحلة تعلمك
              </p>
            </div>
            <Link
              to="/Blog"
              className="btn text-white rounded-pill px-4 py-2"
              style={{ backgroundColor: "#f95700", fontSize: "13px" }}
            >
              عرض الكل
            </Link>
          </div>

          <div className="d-flex flex-column gap-4">
            {featuredPosts.map((post) => (
              <div
                key={post.id}
                className="rounded-4 overflow-hidden border"
                style={{ backgroundColor: "#141416", borderColor: "#27272a" }}
              >
                <div className="row flex-row-reverse g-0 align-items-center">
                  <div className="col-md-6 p-4 p-md-5">
                    <div
                      className="d-flex align-items-center gap-2 mb-3"
                      style={{ fontSize: "12px" }}
                    >
                      <span
                        className="px-2 py-1 rounded-pill text-white"
                        style={{ backgroundColor: "#f95700" }}
                      >
                        {post.category}
                      </span>
                      <span className="text-secondary">
                        ⏱ {post.readTime || "8 دقائق للقراءة"}
                      </span>
                    </div>

                    <h3 className="fw-bold text-white mb-3 h4">{post.title}</h3>
                    <p className="text-secondary small mb-4">
                      {post.excerpt || post.description}
                    </p>

                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={
                            post.author?.avatar || "https://i.pravatar.cc/100"
                          }
                          alt={post.author?.name}
                          className="rounded-circle"
                          style={{
                            width: "35px",
                            height: "35px",
                            objectFit: "cover",
                          }}
                        />
                        <div>
                          <span
                            className="d-block fw-semibold text-white"
                            style={{ fontSize: "12px" }}
                          >
                            {post.author?.name}
                          </span>
                          <span
                            className="d-block text-secondary"
                            style={{ fontSize: "10px" }}
                          >
                            {post.date}
                          </span>
                        </div>
                      </div>
                     <Link
  to={`/Blog/${post.id}`}
  className="rounded-3 d-flex align-items-center justify-content-center text-white text-decoration-none"
  style={{
    width: "100px",
    height: "20px",
    backgroundColor: "#f95700",
  }}
>

                        اقرأ المقال ←
                      </Link>
                    </div>
                  </div>

                  <div
                    className="col-md-6 position-relative"
                    style={{ minHeight: "300px" }}
                  >
                    <span
                      className="position-absolute top-0 e-0 m-3 px-3 py-1 rounded-pill text-dark fw-bold"
                      style={{
                        backgroundColor: "#ffb703",
                        fontSize: "11px",
                        zIndex: 2,
                      }}
                    >
                      ★ مميز
                    </span>
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-100 h-100 object-fit-cover position-absolute top-0 s-0"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Categories Section */}
      <section className="py-5 text-center">
        <div className="container">
        
            <div
                className="d-inline-flex align-items-center gap-1 mb-4 p-2 rounded-pill "
                style={{
                  backgroundColor: "#24160B",
                  border: "1px solid #46240D",
                  fontSize: "12px",
                }}
              >
                <span
                  className="rounded-circle"
                  style={{
                    width: "5px",
                    height: "5px",
                    backgroundColor: "#f95700",
                  }}
                ></span>
                <span
                  className="rounded-circle"
                  style={{
                    width: "6px",
                    height: "6px",
                    backgroundColor: "#f95700",
                  }}
                ></span>
             التصنيفات
          </div>
          <h2 className="fw-600 fs-800 text-white mb-2">استكشف حسب الموضوع</h2>
          <p className="text-secondary small mb-5">
            اعثر على محتوى مصمم حسب اهتماماتك
          </p>

          <div className="row g-4">
            {[
              { title: "إضاءة", count: "3 مقالة", icon: "⚙️" },
              { title: "بورتريه", count: "3 مقالة", icon: "👤" },
              { title: "مناظر طبيعية", count: "2 مقالة", icon: "🏔️" },
              { title: "تقنيات", count: "5 مقالة", icon: "🎛️" },
              { title: "معدات", count: "3 مقالة", icon: "⚙️" },
            ].map((cat, idx) => (
              <div key={idx} className="col-12 col-sm-6 col-md-4 col-lg">
                <div
                  className="p-4 rounded-4 border text-center transition"
                  style={{
                    backgroundColor: "#141416",
                    borderColor: "#27272a",
                    cursor: "pointer",
                  }}
                >
                  <div
                    className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "40px",
                      height: "40px",
                      backgroundColor: "rgba(249, 87, 0, 0.15)",
                      color: "#f95700",
                    }}
                  >
                    {cat.icon}
                  </div>
                  <h6 className="fw-bold text-white m-0">{cat.title}</h6>
                  <small
                    className="text-secondary"
                    style={{ fontSize: "11px" }}
                  >
                    {cat.count}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. أحدث المقالات (Latest Articles) */}
      <section className="py-5">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <div>
              <div
                className="d-inline-flex align-items-center gap-1 mb-4 p-2 rounded-pill "
                style={{
                  backgroundColor: "#24160B",
                  border: "1px solid #46240D",
                  fontSize: "12px",
                }}
              >
                <span
                  className="rounded-circle"
                  style={{
                    width: "5px",
                    height: "5px",
                    backgroundColor: "#f95700",
                  }}
                ></span>
                <span
                  className="rounded-circle"
                  style={{
                    width: "6px",
                    height: "6px",
                    backgroundColor: "#f95700",
                  }}
                ></span>  الأحدث
              </div>
              <h2 className="fw-bold fs-100 text-white m-0">أحدث المقالات</h2>
              <p className="text-secondary small m-0 mt-1">
                محتوى جديد طازج من المطبعة
              </p>
            </div>
            <Link
              to="/Blog"
              className="text-warning text-decoration-none small fw-bold"
            >
              عرض جميع المقالات ←
            </Link>
          </div>

          <div className="row g-4">
            
            {latestPosts.map((post) => (
              <div key={post.id} className="col-md-4">
                <div
                  className="rounded-4 overflow-hidden border h-100 d-flex flex-column"
                  style={{ backgroundColor: "#141416", borderColor: "#27272a" }}
                >
                  <div
                    className="position-relative"
                    style={{ height: "200px" }}
                  >
                    <span
                      className="position-absolute top-0 e-0 m-3 px-2 py-1 rounded-3 text-white fw-semibold"
                      style={{ backgroundColor: "#18181b", fontSize: "11px" }}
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
                    <span
                      className="text-secondary mb-2 d-block"
                      style={{ fontSize: "11px" }}
                    >
                      ⏱ {post.readTime || "7 دقائق للقراءة"} • {post.date}
                    </span>

                    <h5 className="fw-bold text-white mb-2 h6">{post.title}</h5>
                    <p className="text-secondary small mb-4 grow">
                      {post.excerpt || post.description}
                    </p>

                    <div
                      className="d-flex align-items-center justify-content-between pt-3 border-top"
                      style={{ borderColor: "#27272a" }}
                    >
                      <div className="d-flex align-items-center gap-2">
                        <img
                          src={
                            post.author?.avatar || "https://i.pravatar.cc/100"
                          }
                          alt={post.author?.name}
                          className="rounded-circle"
                          style={{
                            width: "30px",
                            height: "30px",
                            objectFit: "cover",
                          }}
                        />
                        <div>
                          <span
                            className="d-block fw-semibold text-white"
                            style={{ fontSize: "11px" }}
                          >
                            {post.author?.name}
                          </span>
                          <span
                            className="d-block text-secondary"
                            style={{ fontSize: "9px" }}
                          >
                            {post.author?.role || "مصور"}
                          </span>
                        </div>
                      </div>

                      <Link
                        to={`/Blog/${post.slug || post.id}`}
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
        </div>
      </section>

      {/* 5. النشرة الإخبارية (Newsletter) */}
      <section className="py-5">
        <div className="container">
          <div
            className="p-4 p-md-5 rounded-4 text-center mx-auto"
            style={{
              backgroundColor: "#141416",
              border: "1px solid #27272a",
              maxWidth: "750px",
            }}
          >
            <div
              className="rounded-3 d-inline-flex align-items-center justify-content-center mb-3 text-white"
              style={{
                width: "48px",
                height: "48px",
                backgroundColor: "#f95700",
              }}
            >
              ✉️
            </div>

            <h3 className="fw-bold fs-100 text-white mb-2">
              اشترك في  <span style={{ color: "#f95700" }}> نشرتنا الإخبارية</span>
            </h3>
            <p className="text-secondary small mb-4">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
              الإلكتروني
            </p>

            <div
              className="d-flex flex-column flex-sm-row gap-2 justify-content-center max-w-md mx-auto mb-4"
              style={{ maxWidth: "450px" }}
            >
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="form-control rounded-pill text-white border-0 px-4 py-2"
                style={{ backgroundColor: "#0c0c0e", fontSize: "13px" }}
              />
              <button
                className="btn text-white fw-bold rounded-2 px-4 py-2"
                style={{
                  backgroundColor: "#f95700",
                  fontSize: "13px",
                  whiteSpace: "nowrap",
                }}
              >
                اشترك الآن
              </button>
            </div>

            <div
              className="d-flex align-items-center justify-content-center gap-2 text-secondary"
              style={{ fontSize: "11px" }}
            >
              <div className="d-flex me-1">
                <img
                  src="https://i.pravatar.cc/100?img=1"
                  className="rounded-circle border border-dark"
                  style={{ width: "22px", height: "22px", marginLeft: "-6px" }}
                  alt=""
                />
                <img
                  src="https://i.pravatar.cc/100?img=2"
                  className="rounded-circle border border-dark"
                  style={{ width: "22px", height: "22px", marginLeft: "-6px" }}
                  alt=""
                />
                <img
                  src="https://i.pravatar.cc/100?img=3"
                  className="rounded-circle border border-dark"
                  style={{ width: "22px", height: "22px" }}
                  alt=""
                />
              </div>
              <span>
                انضم لـ <strong className="text-white">+10,000 مصور</strong>
              </span>
              <span>• بدون إزعاج</span>
              <span>• إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </div>
      </section>

      <footer
        className="pt-5 pb-4 border-top"
        style={{ backgroundColor: "#0c0c0e", borderColor: "#27272a" }}
      >
        <div className="container">
          <div className="row g-4 mb-5">
          
            <div className="col-lg-4">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div
                  className="rounded-circle d-flex align-items-center justify-content-center text-white fw-bold"
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#f95700",
                  }}
                >
                  ع
                </div>
                <h5 className="fw-bold text-white m-0">عدسة</h5>
              </div>
              <p
                className="text-secondary small mb-4"
                style={{ maxWidth: "300px" }}
              >
                مدونة متخصصة في فن التصوير الفوتوغرافي. نبارك معكم أسرار
                المحترفين ونصائح عملية لتطوير مهاراتكم.
              </p>
              <div className="d-flex gap-2">
                {["📹", "💼", "💻", "❌"].map((icon, i) => (
                  <span
                    key={i}
                    className="rounded-circle d-flex align-items-center justify-content-center text-secondary border p-2"
                    style={{
                      width: "32px",
                      height: "32px",
                      borderColor: "#27272a",
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    {icon}
                  </span>
                ))}
              </div>
            </div>

            <div className="col-6 col-lg-2">
              <h6 className="fw-bold text-white mb-3">استكشف</h6>
              <ul className="list-unstyled text-secondary small d-flex flex-column gap-2">
                <li>
                  <Link to="/" className="text-secondary text-decoration-none">
                    الرئيسية
                  </Link>
                </li>
                <li>
                  <Link
                    to="/Blog"
                    className="text-secondary text-decoration-none"
                  >
                    المدونة
                  </Link>
                </li>
                <li>
                  <span
                    className="text-secondary"
                    style={{ cursor: "pointer" }}
                  >
                    من نحن
                  </span>
                </li>
              </ul>
            </div>

            <div className="col-6 col-lg-2">
              <h6 className="fw-bold text-white mb-3">التصنيفات</h6>
              <ul className="list-unstyled text-secondary small d-flex flex-column gap-2">
                <li>إضاءة</li>
                <li>بورتريه</li>
                <li>مناظر طبيعية</li>
                <li>تقنيات</li>
              </ul>
            </div>

            <div className="col-lg-4">
              <h6 className="fw-bold text-white mb-3">ابقى على اطلاع</h6>
              <p className="text-secondary small mb-3">
                اشترك للحصول على أحدث المقالات والتحديثات.
              </p>
              <div className="d-flex gap-2">
                <input
                  type="email"
                  placeholder="أدخل بريدك الإلكتروني"
                  className="form-control rounded-pill text-white border-0 px-3"
                  style={{ backgroundColor: "#141416", fontSize: "12px" }}
                />
                <button
                  className="btn text-white fw-bold rounded-pill px-4"
                  style={{ backgroundColor: "#f95700", fontSize: "12px" }}
                >
                  اشترك
                </button>
              </div>
            </div>
          </div>

          <div
            className="d-flex flex-column flex-sm-row align-items-center justify-content-between pt-4 border-top text-secondary small"
            style={{ borderColor: "#27272a", fontSize: "11px" }}
          >
            <p className="m-0">© 2026 عدسة. صنع بكل ❤️ جميع الحقوق محفوظة.</p>
            <div className="d-flex gap-3 mt-2 mt-sm-0">
              <span>سياسة الخصوصية</span>
              <span>شروط الخدمة</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
