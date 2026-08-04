import  { useState } from "react";

import postsData from "../../data/PostsData.json";

export default function CategoryFilters({ onSelectCategory }) {

  const posts = Array.isArray(postsData) ? postsData : (postsData.posts || []);
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const categories = ["الكل", ...new Set(posts.map((post) => post.category).filter(Boolean))];

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    if (onSelectCategory) {
      onSelectCategory(category);
    }
  };

  return (
    <div className="d-flex flex-wrap gap-2 justify-content-center my-4">
      {categories.map((category, index) => (
        <button
          key={index}
          onClick={() => handleCategoryClick(category)}
          className={`btn btn-sm rounded-pill px-3 py-1.5 transition-all ${
            selectedCategory === category
              ? "btn-orange text-white"
              : "btn-dark text-secondary border-secondary"
          }`}
          style={{
            backgroundColor: selectedCategory === category ? "#f95700" : "#141416",
            borderColor: selectedCategory === category ? "#f95700" : "#27272a",
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}