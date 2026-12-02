function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <div className="brand-mark" aria-hidden="true">✂</div>
        <div>
          <h1>Pattern Studio</h1>
          <p className="tagline">Draft a bodice block from your client's measurements.</p>
        </div>
      </div>
      <div className="tape" aria-hidden="true" />
    </header>
  );
}

export default Header;
