export default function MedicineCard({
  image,
  title,
  rating,
  reviews,
  description,
  tags,
  servingSize,
  totalServings,
  affordability,
  price,
  onBuy,
}) {
  return (
    <article className="medicine-card">
      <div className="card-image-box">
        <img src={image} alt={title} />
      </div>

      <div className="card-body">
        <h2 className="card-title">{title}</h2>

        <div className="card-rating">
          <div className="stars-row" aria-label={`${rating} out of 5 stars`}>
            {[0, 1, 2, 3, 4].map((index) => (
              <span
                key={index}
                className={index < rating ? 'star-filled' : 'star-empty'}
              >
                ★
              </span>
            ))}
          </div>
          <span className="reviews-count">({reviews})</span>
        </div>

        <p className="card-desc">{description}</p>

        <div className="card-tags">
          {tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>

        <div className="card-specs">
          <div className="spec-row">
            <span className="spec-label">Serving Size</span>
            <span className="spec-value">{servingSize}</span>
          </div>
          <div className="spec-row">
            <span className="spec-label">Total Servings</span>
            <span className="spec-value">{totalServings}</span>
          </div>
          <div className="spec-row">
            <span className="spec-label">Affordability</span>
            <span className="spec-value">
              <span className="affordability-active">
                {'$'.repeat(affordability)}
              </span>
              <span className="affordability-muted">
                {'$'.repeat(3 - affordability)}
              </span>
            </span>
          </div>
        </div>

        <button
          type="button"
          className="card-buy-btn"
          onClick={() => onBuy(title, price)}
        >
          Buy now - ${price}
        </button>
      </div>
    </article>
  )
}
