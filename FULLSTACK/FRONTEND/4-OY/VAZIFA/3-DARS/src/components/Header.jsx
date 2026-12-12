function Header() {
  return (
    <>
      <header id="home" className="site-header">
        <div className="navbar">
          <div className="navbar-inner">
            <a href="#home" className="brand-logo">
              <img src="./site-logo.svg" alt="site logo" />
            </a>

            <nav className="nav-links">
              <a href="#living-room">LIVING ROOM</a>
              <a href="#sofas">BEDROOM</a>
              <a href="#sofas">KITCHEN &amp; DINING</a>
              <a href="#footer">CONTACT</a>
            </nav>

            <div className="nav-icons">
              <a href="#product" title="Cart">
                <img src="./shop-logo.svg" alt="shop logo" />
              </a>
              <a href="#home" title="Account">
                <img src="./profile-log.svg" alt="profile-log" />
              </a>
              <a href="#sofas" title="Search">
                <img src="./menu-search-logo.svg" alt="menu search logo" />
              </a>
            </div>
          </div>
        </div>

        <section className="hero-home">
          <div className="container center-text">
            <h1>Your Best Value Products</h1>
            <p className="hero-subtitle">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <a href="#sofas" className="btn-primary">
              SHOP NOW
            </a>

            <div className="hero-banner-box">
              <div className="img-placeholder h-280 bg-grey">
                <div className="starburst-badge">
                  <span>
                    Low
                    <br />
                    Prices
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </header>
    </>
  );
}

export default Header;
