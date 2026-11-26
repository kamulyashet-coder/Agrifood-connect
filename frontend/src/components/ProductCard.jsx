import {Link} from "react-router-dom";
export default function ProductCard({product}){return <article className="product-card">
 <Link to={`/products/${product.id}`} className="product-photo"><img src={product.image} alt={product.name}/><span className="tag">{product.tag}</span><b>↗</b></Link>
 <div className="product-body"><div className="product-meta"><span>{product.category}</span><span>● Fresh</span></div><Link className="product-name" to={`/products/${product.id}`}>{product.name}</Link><p className="seller-name">By {product.seller}</p><div className="product-bottom"><strong>₹{product.price}<small> / {product.unit}</small></strong><Link to={`/products/${product.id}`} className="circle-arrow">↗</Link></div></div>
 </article>}