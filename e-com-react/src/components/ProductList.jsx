import ProductItem from './ProductItem';

function ProductList({ products }) {
  return (
    <>
      <h1>Our Products</h1> {}
      <div className="products-container">
        {products.map((product) => (
          <ProductItem key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}

export default ProductList;