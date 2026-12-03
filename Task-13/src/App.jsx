import ProductCard from "./components/ProductCard.jsx";
import "./App.css";

const products = [
  {
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700",
    title: "Laptop",
    description: "A powerful laptop for coding, learning, and everyday productivity.",
  },
  {
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
    title: "Smartphone",
    description: "A modern smartphone with useful features for everyday life.",
  },
  {
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    title: "Headphones",
    description: "Comfortable headphones for music, calls, and focused work.",
  },
];

function App() {
  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">REACT COMPONENTS</p>
        <h1>Our Products</h1>
        <p className="subtitle">
          One reusable component, multiple products — powered by props.
        </p>
      </header>

      <section className="product-list" aria-label="Product list">
        {products.map((product) => (
          <ProductCard
            key={product.title}
            image={product.image}
            title={product.title}
            description={product.description}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
