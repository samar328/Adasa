import { Link } from "react-router-dom";
import postsData from "../../data/PostsData.json";

export default function About() {
  
  const stats = [
    { number: "+2 مليون", label: "قارئ شهرياً", icon: "👥" },
    { number: "+500", label: "مقالة منشورة", icon: "📰" },
    { number: "+50", label: "كاتب خبير", icon: "✍️" },
    { number: "+15", label: "تصنيف", icon: "📖" },
  ];

  const values = [
    { title: "الجودة أولاً", desc: "محتوى مدروس ومكتب بخبرة", icon: "🎯" },
    { title: "تركيز عملي", desc: "أمثلة واقعية يمكنك تطبيقها اليوم", icon: "⚡" },
    { title: "المجتمع", desc: "تعلم مع آلاف المصورين", icon: "🤝" },
    { title: "دائماً محدث", desc: "أحدث الاتجاهات وأفضل الممارسات", icon: "🔄" },
  ];

  const posts = Array.isArray(postsData) ? postsData : (postsData.posts || []);

  const rawAuthors = postsData.authors || posts.map(post => post.author).filter(Boolean);
  
  const teamMembers = Array.from(
    new Map(rawAuthors.map(item => [item.name || item.id, item])).values()
  );

  return (
    <div className="text-white min-vh-100" style={{ backgroundColor: "#0c0c0e" }}>
     
      <section className="py-5 text-center position-relative border-bottom" style={{ borderColor: "#18181b" }}>
        <div className="container py-4">
          <div
            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
            style={{ backgroundColor: "#24160B", border: "1px solid #46240D", fontSize: "12px" }}
          ><span className="rounded-circle" style={{ width: "5px", height: "5px", backgroundColor: "#f95700" }}></span>
            <span className="rounded-circle" style={{ width: "6px", height: "6px", backgroundColor: "#f95700" }}></span>
            <span className="text-secondary">من نحن</span>
          </div>

          <h1 className="display-4 fw-black text-white mb-3" style={{ fontWeight: 900 }}>
            مهمتنا هي <span style={{ color: "#f95700" }}>الإعلام والإلهام</span>
          </h1>
          <p className="text-secondary mx-auto mb-5" style={{ maxWidth: "650px", fontSize: "15px", lineHeight: "1.8" }}>
            مدونة متخصصة في فن التصوير الفوتوغرافي، نأخذكم مع المقالات وأسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="row g-3 justify-content-center">
            {stats.map((item, index) => (
              <div key={index} className="col-6 col-md-3">
                <div
                  className="p-3 rounded-4 border text-center"
                  style={{ backgroundColor: "#141416", borderColor: "#27272a" }}
                >
                  <div className="fs-4 mb-1">{item.icon}</div>
                  <h3 className="fw-bold text-white mb-0" style={{ fontSize: "20px" }}>{item.number}</h3>
                  <span className="text-secondary small" style={{ fontSize: "12px" }}>{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 border-bottom" style={{ borderColor: "#18181b" }}>
        <div className="container text-center">
          <h2 className="h3 fw-bold text-white mb-2">
            | <span style={{ color: "#f95700" }}>قيمنا</span> |
          </h2>
          <p className="text-secondary small mb-5">المبادئ التي توجه كل ما نقوم بإنشائه</p>

          <div className="row g-4">
            {values.map((val, index) => (
              <div key={index} className="col-12 col-sm-6 col-lg-3">
                <div
                  className="p-4 rounded-4 border h-100 d-flex flex-column align-items-center justify-content-center"
                  style={{ backgroundColor: "#141416", borderColor: "#27272a" }}
                >
                  <div className="fs-2 mb-3">{val.icon}</div>
                  <h5 className="fw-bold text-orange-500 text-orange-custom  mb-2" style={{ fontSize: "16px" }}>{val.title}</h5>
                  <p className="text-secondary small mb-0" style={{ fontSize: "12px" }}>{val.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container text-center">
          <div
            className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill mb-3"
            style={{ backgroundColor: "#24160B", border: "1px solid #46240D", fontSize: "12px" }}
          >
            <span className="rounded-circle" style={{ width: "5px", height: "5px", backgroundColor: "#f95700" }}></span>
            <span className="rounded-circle" style={{ width: "6px", height: "6px", backgroundColor: "#f95700" }}></span>
            <span className="text-secondary">فريقنا</span>
          </div>

          <h2 className="display-6 fw-bold text-white mb-2">تعرف على كتابنا</h2>
          <p className="text-secondary small mb-5">فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>

          <div className="row g-4 justify-content-center">
            {teamMembers.map((member, index) => (
              <div key={member.id || index} className="col-12 col-sm-6 col-lg-4">
                <div
                  className="p-4 rounded-4 border d-flex flex-column align-items-center"
                  style={{ backgroundColor: "#141416", borderColor: "#27272a" }}
                >
                  
                  <div className="position-relative mb-3">
                    <img
                      src={member.image || member.avatar}
                      alt={member.name || "كاتب"}
                      className="rounded-circle object-fit-cover"
                      style={{ width: "100px", height: "100px" }}
                    />
                    <span
                      className="position-absolute bottom-0 e-0 rounded-circle d-flex align-items-center justify-content-center text-white"
                      style={{ width: "20px", height: "20px", backgroundColor: "#f95700", fontSize: "10px" }}
                    >
                      ✓
                    </span>
                  </div>

                  <h5 className="fw-bold text-white mb-1" style={{ fontSize: "16px" }}>
                    {member.name}
                  </h5>
                  <span className="small mb-3" style={{ color: "#f95700", fontSize: "12px" }}>
                    {member.role || member.title || "مصور محترف"}
                  </span>

                  <div className="d-flex align-items-center gap-2">
                    <a href="#linkedin" className="btn btn-dark btn-sm rounded-3 p-1.5" style={{ backgroundColor: "#1f1f23", border: "1px solid #27272a" }}>in</a>
                    <a href="#github" className="btn btn-dark btn-sm rounded-3 p-1.5" style={{ backgroundColor: "#1f1f23", border: "1px solid #27272a" }}>⚙️</a>
                    <a href="#x" className="btn btn-dark btn-sm rounded-3 p-1.5" style={{ backgroundColor: "#1f1f23", border: "1px solid #27272a" }}>𝕏</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: "#f95700" }} className="py-5 text-white text-center">
        <div className="container py-4">
          <h2 className="display-6 fw-black mb-3" style={{ fontWeight: 800 }}>
            لديك أسئلة؟ دعنا نتحدث!
          </h2>
          <p className="mx-auto mb-4" style={{ maxWidth: "600px", opacity: 0.9, fontSize: "14px" }}>
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>
          <div className="d-flex align-items-center justify-content-center gap-3">
            <Link
              to="/contact"
              className="btn btn-dark rounded-3 px-4 py-2 text-white fw-bold d-flex align-items-center gap-2"
              style={{ backgroundColor: "#000", border: "none" }}
            >
              ✉️ تواصل معنا
            </Link>
            <Link
              to="/Blog"
              className="btn border border-white rounded-3 px-4 py-2 text-white fw-bold"
              style={{ backgroundColor: "transparent" }}
            >
              تصفح المقالات
            </Link>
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