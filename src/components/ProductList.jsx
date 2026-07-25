import ProductCard from "./Productcard";
import { useProducts } from "../Context/ProductContext";
import Spinner from "./Spinner";

const ProductList = () => {
  const { products, loading, error } = useProducts();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {loading && <Spinner />}
      {error && <div className="error">{error}</div>}
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
