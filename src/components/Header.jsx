import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header>
      <div className="nav-container">
        <div className="logo">
          <span className="logo-text">QFS LEDGER (WALLET)</span>
        </div>

        <button className="mobile-menu-btn" aria-label="Toggle navigation menu">
          <span></span><span></span><span></span>
        </button>

        <nav className="nav-menu" aria-label="Main navigation">
          <ul>
            <li>
              <a href="#products">Products <i className="fas fa-chevron-down"></i></a>
              <ul className="dropdown">
                <li><Link to="/login">QFS Ledger Stax</Link></li>
                <li><Link to="/login">Ledger Wallet Web3</Link></li>
                <li><Link to="/login">Ledger Nano S Plus</Link></li>
                <li><Link to="/login">QFS Wallet</Link></li>
              </ul>
            </li>
            <li>
              <a href="#services">Services <i className="fas fa-chevron-down"></i></a>
              <ul className="dropdown">
                <li><Link to="/login">QFS Ledger Live</Link></li>
                <li><Link to="/login">Ledger Recovery</Link></li>
                <li><Link to="/login">Crypto Prices</Link></li>
              </ul>
            </li>
            <li>
              <a href="#learn">Learn <i className="fas fa-chevron-down"></i></a>
              <ul className="dropdown">
                <li><Link to="/login">XRP Wallet Guide</Link></li>
                <li><Link to="/login">Bitcoin Security</Link></li>
                <li><Link to="/login">Crypto Basics</Link></li>
              </ul>
            </li>
            <li><Link to="/login">Support</Link></li>
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="btn btn-outline">Log In</Link>
          <Link to="/login" className="btn btn-primary">QFS Wallet Signup</Link>
        </div>
      </div>
    </header>
  )
}