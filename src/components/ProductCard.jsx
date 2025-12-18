function ProductCard({ name, price, description }) {
  return (
    <div className="border p-4 rounded">
      <h3>{name}</h3>
      <p>{description}</p>
      <strong>${price}</strong>
    </div>
  );
}

export default ProductCard;
