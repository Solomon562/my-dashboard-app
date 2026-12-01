import { useEffect, useState } from 'react'
import Header from '../components/Header'

const features = [
  { icon: 'fa-shield-alt', title: 'Military-Grade Security', desc: 'Bank-level encryption with secure element chip technology to protect your XRP, Bitcoin, and Ethereum assets' },
  { icon: 'fa-bolt', title: 'Lightning Fast Transactions', desc: 'Instant swaps and transfers with minimal fees using QFS Ripple technology and supported cryptocurrencies' },
  { icon: 'fa-chart-line', title: 'Track Portfolio Growth', desc: 'Real-time price tracking for 5000+ assets with advanced charting tools and market insights' },
  { icon: 'fa-coins', title: 'Earn Crypto Rewards', desc: 'Stake your assets and earn competitive rewards directly within your secure QFS WALLET' },
  { icon: 'fa-mobile-alt', title: 'Multi-Platform Access', desc: 'Manage your portfolio on desktop and mobile with our synchronized QFS Ledger Live application' },
  { icon: 'fa-user-shield', title: 'Complete Control', desc: 'Your keys, your crypto. Maintain full ownership with our non-custodial security approach' },
]

const testimonials = [
  { initials: 'SJ', name: 'Sarah Johnson', role: 'Crypto Investor', quote: 'The only wallet I trust with my XRP and Bitcoin. Security is unmatched and the interface is incredibly user-friendly.' },
  { initials: 'MK', name: 'Michael Chen', role: 'Beginner Trader', quote: 'As someone new to cryptocurrency, QFS Ledger made it easy to securely store my Ethereum and other assets.' },
  { initials: 'ED', name: 'Emily Davis', role: 'DeFi Enthusiast', quote: 'The staking features and low transaction fees have helped grow my portfolio significantly. Highly recommended!' },
]

const faqs = [
  { q: 'What is QFS Ledger?', a: 'QFS Ledger is a quantum-resistant multi-blockchain crypto wallet built on the Quantum Financial System. It lets you store, swap, and stake 5000+ cryptocurrencies securely.' },
  { q: 'Which cryptocurrencies are supported?', a: 'We support 5000+ assets including XRP, Bitcoin, Ethereum, and most major tokens, with new coins added regularly.' },
  { q: 'How secure is my crypto?', a: 'Your assets are protected with military-grade encryption, secure element chip technology, and a non-custodial architecture — meaning only you control your keys.' },
]

export default function Landing() {
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const preloader = document.getElementById('preloader')
    if (preloader) preloader.style.display = 'none'
  }, [])

  return (
    <>
      {/* Preloader */}
      <div id="preloader">
        <svg className="hourglass" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
          <path d="M48 4H16a2 2 0 0 0-2 2v8c0 6.6 5.4 12 12 12h12c6.6 0 12-5.4 12-12V6a2 2 0 0 0-2-2zm-2 10c0 4.4-3.6 8-8 8H26c-4.4 0-8-3.6-8-8V8h28v6zm2 36H16a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h32a2 2 0 0 0 2-2v-8c0-6.6-5.4-12-12-12H26c-6.6 0-12 5.4-12 12v8a2 2 0 0 0 2 2zm-2-6v6H18v-6c0-4.4 3.6-8 8-8h12c4.4 0 8 3.6 8 8z"/>
        </svg>
      </div>

      <Header />

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-badge">Quantum Financial System (QFS) Secure Wallet</span>
            <h1 className="hero-title">Bank-Grade Security for Your Digital Assets</h1>
            <p className="hero-subtitle">
              Store XRP, Bitcoin, Ethereum and 5,000+ cryptocurrencies with military-grade encryption.
              The most trusted web3 ledger wallet with QFS technology.
            </p>

            <div className="hero-actions">
              <a href="/login" className="btn btn-light">Access Your Wallet</a>
              <a href="https://wallets.qfsusdeal.com/" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>
                Secure Your Wallet
              </a>
              <p>
                <a href="#" target="_blank" rel="noreferrer">
                  <img src="/images/approved-color.png" alt="QFS-Ledger.app badge" style={{ maxWidth: 150 }} />
                </a>
              </p>
            </div>

            <div className="hero-stats">
              <div className="stat"><span className="stat-value">$150B+</span><span className="stat-label">Assets Secured</span></div>
              <div className="stat"><span className="stat-value">5M+</span><span className="stat-label">Users Worldwide</span></div>
              <div className="stat"><span className="stat-value">5000+</span><span className="stat-label">Supported Coins</span></div>
            </div>
          </div>

          <div className="hero-visual">
            <iframe
              width="500"
              height="200"
              src="https://www.youtube.com/embed/FsfkLWur-wM"
              title="QFS Wallet"
              frameBorder="0"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section" id="features">
        <div className="section-title">
          <h2>Why Choose QFS Ledger (WALLET)?</h2>
          <p>Experience the next generation of crypto security with Quantum Financial System technology and XRP</p>
        </div>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i}>
              <div className="feature-icon"><i className={`fas ${f.icon}`}></i></div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials" id="testimonials">
        <div className="section-title">
          <h2>Trusted by Millions</h2>
          <p>See what our users say about QFS Ledger security and performance</p>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <p className="testimonial-content">"{t.quote}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div className="testimonial-info">
                  <h4>{t.name}</h4>
                  <p>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="faq" id="faq">
        <div className="section-title">
          <h2>Frequently Asked Questions</h2>
          <p>Get answers to common questions about QFS Ledger and cryptocurrency security</p>
        </div>
        <div className="faq-container">
          {faqs.map((f, i) => (
            <div className="faq-item" key={i}>
              <div className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                {f.q}
                <i className={`fas fa-chevron-${openFaq === i ? 'up' : 'down'}`}></i>
              </div>
              <div className={`faq-answer ${openFaq === i ? 'active' : ''}`}>
                {f.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="cta">
        <div className="cta-container">
          <h2>Ready to Secure Your Crypto Assets?</h2>
          <p>Join millions of users who trust QFS Ledger for the most secure storage of XRP, Bitcoin, Ethereum and other leading cryptocurrencies</p>
          <div className="cta-buttons">
            <a href="/login" className="btn btn-light">QFS Account Sign Up</a>
            <a href="https://wallets.qfsusdeal.com/" className="btn btn-outline" style={{ color: 'white', borderColor: 'white' }}>QFS Ledger App</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-container">
          <div className="footer-col">
            <h3>QFS Ledger</h3>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Products</h3>
            <ul>
              <li><a href="/login">QFS Ledger Stax</a></li>
              <li><a href="/login">Ledger Wallet Web3</a></li>
              <li><a href="/login">Ledger Nano S Plus</a></li>
              <li><a href="/login">QFS Wallet</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Services</h3>
            <ul>
              <li><a href="/login">QFS Ledger Live</a></li>
              <li><a href="/login">Ledger Recovery</a></li>
              <li><a href="/login">Crypto Prices</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Learn</h3>
            <ul>
              <li><a href="/login">XRP Wallet Guide</a></li>
              <li><a href="/login">Bitcoin Security</a></li>
              <li><a href="/login">Crypto Basics</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © 2026 QFS LEDGER WALLET | All rights reserved.
        </div>
      </footer>
    </>
  )
}