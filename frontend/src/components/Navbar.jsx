import {useState} from "react";
import {Link,NavLink,useNavigate} from "react-router-dom";
export default function Navbar(){
 const [open,setOpen]=useState(false),navigate=useNavigate();
 const close=()=>setOpen(false);
 return <header className="header"><div className="container nav">
  <Link to="/" className="brand" onClick={close}><span className="brand-icon">🌱</span><span>AgriFood<span className="brand-light">Connect</span></span></Link>
  <button className="hamburger" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?"✕":"☰"}</button>
  <nav className={open?"nav-links show":"nav-links"}>
   <NavLink to="/" end onClick={close}>Home</NavLink><NavLink to="/products" onClick={close}>Explore Products</NavLink><a href="/#about" onClick={close}>About Us</a>
   <button className="nav-login" onClick={()=>{close();navigate("/login")}}>Login ↗</button><button className="nav-join" onClick={()=>{close();navigate("/register")}}>Join Us</button>
  </nav>
 </div></header>;
}