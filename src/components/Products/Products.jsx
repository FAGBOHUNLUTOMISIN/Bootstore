import { useState, useEffect } from "react";
import "./Products.css";

const DEMO_BOOTS = [
  {
    id: "nike-mercurial-superfly-9",
    name: "Nike Mercurial Superfly 9 Elite",
    price: "$274.99",
    extractedPrice: 274.99,
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800",
    brand: "Nike",
    badge: "Best Seller",
    rating: 4.9,
    reviews: 2847,
    source: "Nike Official",
    description: "Elite speed boot with Vaporposite+ upper and Air Zoom technology"
  },
  {
    id: "adidas-predator-elite",
    name: "Adidas Predator Elite FG",
    price: "$259.00",
    extractedPrice: 259.00,
    img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=800",
    brand: "Adidas",
    badge: "New",
    rating: 4.8,
    reviews: 1523,
    source: "Adidas Official",
    description: "Control the game with Strikeskin technology and Primeknit upper"
  },
  {
    id: "puma-future-ultimate",
    name: "Puma Future Ultimate FG/AG",
    price: "$219.95",
    extractedPrice: 219.95,
    img: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?auto=format&fit=crop&q=80&w=800",
    brand: "Puma",
    badge: "Sale",
    rating: 4.7,
    reviews: 892,
    source: "Puma Official",
    description: "Adaptive fit with FUZIONFIT360 technology and PWRPRINT"
  },
  {
    id: "nike-phantom-luna",
    name: "Nike Phantom Luna II Elite",
    price: "$235.00",
    extractedPrice: 235.00,
    img: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&q=80&w=800",
    brand: "Nike",
    badge: "Limited",
    rating: 4.9,
    reviews: 3421,
    source: "Nike Official",
    description: "Designed for precision and power with Gripknit upper"
  },
  {
    id: "new-balance-furon",
    name: "New Balance Furon v7 Pro",
    price: "$199.99",
    extractedPrice: 199.99,
    img: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&q=80&w=800",
    brand: "New Balance",
    badge: null,
    rating: 4.6,
    reviews: 634,
    source: "New Balance",
    description: "Lightweight speed boot with Hypoknit upper and off-set lacing"
  },
  {
    id: "mizuno-morelia",
    name: "Mizuno Morelia Neo IV Beta",
    price: "$289.00",
    extractedPrice: 289.00,
    img: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&q=80&w=800",
    brand: "Mizuno",
    badge: "Top Rated",
    rating: 4.9,
    reviews: 445,
    source: "Mizuno Official",
    description: "Japanese craftsmanship with premium K-leather and Beta mesh"
  },
  {
    id: "adidas-x-crazyfast",
    name: "Adidas X Crazyfast Elite",
    price: "$249.99",
    extractedPrice: 249.99,
    img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&q=80&w=800",
    brand: "Adidas",
    badge: "New",
    rating: 4.8,
    reviews: 1124,
    source: "Adidas Official",
    description: "Lightweight speed boot with Speedskin 2.0 and carbon fiber"
  },
  {
    id: "nike-tiempo-legend",
    name: "Nike Tiempo Legend 10 Elite",
    price: "$229.99",
    extractedPrice: 229.99,
    img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=800",
    brand: "Nike",
    badge: null,
    rating: 4.7,
    reviews: 1876,
    source: "Nike Official",
    description: "Legendary touch with FlyTouch Plus engineered leather"
  },
  {
    id: "puma-ultra-ultimate",
    name: "Puma Ultra Ultimate FG/AG",
    price: "$209.99",
    extractedPrice: 209.99,
    img: "https://images.unsplash.com/photo-1556906781-9a412961c28c?auto=format&fit=crop&q=80&w=800",
    brand: "Puma",
    badge: "Sale",
    rating: 4.6,
    reviews: 756,
    source: "Puma Official",
    description: "Ultra-fast with lightweight ULTRAWEAVE upper and PWRPRINT"
  },
  {
    id: "asics-ds-light",
    name: "Asics DS Light X-Fly Pro",
    price: "$189.99",
    extractedPrice: 189.99,
    img: "https://images.unsplash.com/photo-1605034313761-73ea4a0cfbf3?auto=format&fit=crop&q=80&w=800",
    brand: "Asics",
    badge: null,
    rating: 4.5,
    reviews: 423,
    source: "Asics Official",
    description: "Japanese lightweight boot with kangaroo leather and FlyteFoam"
  },
  {
    id: "under-armour-magnetico",
    name: "Under Armour Magnetico Select 3.0",
    price: "$179.99",
    extractedPrice: 179.99,
    img: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=800",
    brand: "Under Armour",
    badge: "Best Seller",
    rating: 4.7,
    reviews: 2134,
    source: "Under Armour",
    description: "Form-fitting synthetic upper with Charged Cushioning"
  },
  {
    id: "joma-top-flex",
    name: "Joma Top Flex Rebound",
    price: "$149.99",
    extractedPrice: 149.99,
    img: "https://images.unsplash.com/photo-1579338559194-a162d19bd842?auto=format&fit=crop&q=80&w=800",
    brand: "Joma",
    badge: null,
    rating: 4.4,
    reviews: 567,
    source: "Joma Official",
    description: "Spanish craftsmanship with premium leather and Rebound technology"
  }
];

function Products() {
  const [boots, setBoots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setBoots(DEMO_BOOTS);
      setLoading(false);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  const filteredBoots = filter === "all" 
    ? boots 
    : boots.filter(b => b.brand.toLowerCase() === filter.toLowerCase());

  const brands = ["all", ...new Set(boots.map(b => b.brand))];

  if (loading) {
    return (
      <section id="shop" className="products">
        <div className="products-loader">
          <div className="loader-spinner"></div>
          <p>Loading premium boots...</p>
        </div>
      </section>
    );
  }

  return (
    <section id="shop" className="products">
      <div className="products-background">
        <div className="gradient-orb orb-3"></div>
        <div className="noise-overlay"></div>
      </div>

      <div className="section-header">
        <div className="section-badge">
          <span className="badge-pulse"></span>
          Premium Collection
        </div>
        <h2>Recommended for you</h2>
        <p className="section-subtitle">
          Professional-grade football boots curated for elite performance
        </p>

        <div className="brand-filter">
          {brands.map(brand => (
            <button
              key={brand}
              className={`filter-btn ${filter === brand ? "active" : ""}`}
              onClick={() => setFilter(brand)}
            >
              {brand === "all" ? "All Brands" : brand}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filteredBoots.map((boot, index) => (
          <div
            className="card"
            key={boot.id}
            style={{ animationDelay: `${index * 0.08}s` }}
          >
            {boot.badge && (
              <div className={`card-badge ${boot.badge.toLowerCase().replace(/\s+/g, "-")}`}>
                {boot.badge}
              </div>
            )}

            <div className="img-container">
              <img
                src={boot.img}
                alt={boot.name}
                loading="lazy"
                onError={(e) => {
                  e.target.src = "https://placehold.co/400x400/1a1a1a/525252?text=No+Image";
                }}
              />
              <div className="card-overlay">
                <button className="quick-view">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                  Quick View
                </button>
              </div>
              <button className="wishlist-btn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            <div className="card-info">
              <div className="card-meta">
                <span className="brand-label">{boot.brand}</span>
                <div className="rating">
                  <span className="star">★</span>
                  <span className="rating-value">{boot.rating}</span>
                  <span className="reviews">({boot.reviews.toLocaleString()})</span>
                </div>
              </div>

              <h3>{boot.name}</h3>
              <p className="product-description">{boot.description}</p>

              <div className="source-tag">
                <span>via {boot.source}</span>
              </div>

              <div className="card-footer">
                <div className="price-block">
                  <p className="price">{boot.price}</p>
                  {boot.extractedPrice > 200 && (
                    <span className="price-note">Premium Tier</span>
                  )}
                </div>
                <button className="buy-btn">
                  <span>Add to Cart</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="view-all">
        <button className="btn-outline">
          View All Products
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default Products;