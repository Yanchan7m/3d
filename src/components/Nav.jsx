export default function Nav({ count, onCart }) {
  return (
    <div className="nav-outer">
      <nav className="wrap nav" aria-label="Navigation principale">
        <a href="#top" className="brand">RACINE</a>
        <div className="nav-links">
          <a href="#ingredients">Ingrédients</a>
          <a href="#produit">Le produit</a>
          <a href="#rituel">Le rituel</a>
        </div>
        <button className="cart-btn" onClick={onCart} aria-label="Voir le panier">
          Panier <span className="cart-count">{count}</span>
        </button>
      </nav>
    </div>
  )
}
