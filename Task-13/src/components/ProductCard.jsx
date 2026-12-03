function ProductCard({ image, title, description }) {
  return (
    <article className="product-card">
      <img className="product-image" src={image} alt={title} />
      <div className="product-info">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}

export default ProductCard;
