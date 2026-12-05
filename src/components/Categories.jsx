function Categories() {
  const categories = [
    {
      icon: "fa-faucet",
      title: "Plumbing",
      description: "Water leakage, taps, washroom and drainage issues."
    },
    {
      icon: "fa-bolt",
      title: "Electrical",
      description: "Fan, lights, switches and electricity problems."
    },
    {
      icon: "fa-bed",
      title: "Furniture",
      description: "Bed, table, chair and cupboard maintenance."
    },
    {
      icon: "fa-broom",
      title: "Cleanliness",
      description: "Room cleaning and washroom hygiene complaints."
    },
    {
      icon: "fa-wifi",
      title: "Internet",
      description: "Wi-Fi connectivity and network problems."
    },
    {
      icon: "fa-ellipsis",
      title: "Other Issues",
      description: "Report any other hostel-related problems."
    }
  ];

  return (
    <section id="categories" className="view-section">
      <div className="container">

        <div className="section-header">
          <span className="section-subtitle">Complaint Categories</span>
          <h2 className="section-title">What Needs Fixing?</h2>
          <p className="section-desc">
            Select a category to report your hostel maintenance issue.
          </p>
        </div>

        <div className="category-grid">
          {categories.map((category, index) => (
            <a
              href="#submit-complaint"
              className="glass-card category-card"
              key={index}
            >
              <div className="category-icon">
                <i className={`fa-solid ${category.icon}`}></i>
              </div>

              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;