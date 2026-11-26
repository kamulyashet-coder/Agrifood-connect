import {Link} from "react-router-dom";
export default function Footer(){return <footer className="footer" id="about"><div className="container footer-grid">
 <div><Link to="/" className="brand footer-brand"><span className="brand-icon">🌱</span><span>AgriFood<span className="brand-light">Connect</span></span></Link><p>Bringing local farmers, homegrown goodness and fresh food closer to your table.</p></div>
 <div><h4>Explore</h4><Link to="/products">All Products</Link><Link to="/login">Buyer Login</Link><Link to="/register">Create Account</Link></div>
 <div><h4>Our community</h4><a href="mailto:hello@agrifoodconnect.example">Contact Us</a><a href="#about">Our Purpose</a><a href="#about">Support Local</a></div>
 <div><h4>Good food. Fair connections.</h4><p>Choose local. Eat fresh. Support the people who grow your food.</p></div>
 </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} AgriFood Connect</span><span>Made with care for local communities ♥</span></div></footer>}