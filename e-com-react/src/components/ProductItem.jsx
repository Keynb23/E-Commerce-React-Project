function ProductItem({ product }) {
    return (
      <div className="product-item">
        <img src={product.image} alt={product.name} style={{ width: '100%', maxHeight: '150px', objectFit: 'cover' }} />
        <h2>{product.name}</h2>
        <p>${product.price.toFixed(2)}</p>
        <p>{product.description || "No description available"}</p>
      </div>
    );
  }
  
  export default ProductItem;