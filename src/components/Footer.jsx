export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <div className="foot-brand">RACINE</div>
          <p style={{ color: 'var(--ink-faint)', fontSize: '0.86rem', marginTop: '0.8rem', maxWidth: '26ch' }}>
            Compléments adaptogènes, formulés court.
          </p>
        </div>
        <div className="foot-cols">
          <div className="foot-col">
            <h4>Produit</h4>
            <a href="#ingredients">Ingrédients</a>
            <a href="#produit">Le produit</a>
            <a href="#rituel">Le rituel</a>
          </div>
          <div className="foot-col">
            <h4>Maison</h4>
            <a href="#">Notre approche</a>
            <a href="#">Traçabilité</a>
            <a href="#">Contact</a>
          </div>
          <div className="foot-col">
            <h4>Aide</h4>
            <a href="#">Livraison</a>
            <a href="#">Conseils d'usage</a>
            <a href="#">Mentions légales</a>
          </div>
        </div>
      </div>
      <div className="wrap foot-legal">
        <span>© 2026 RACINE. Les compléments alimentaires ne se substituent pas à une alimentation variée.</span>
        <span>Conçu avec sobriété</span>
      </div>
    </footer>
  )
}
