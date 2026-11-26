// import {BrowserRouter,Routes,Route,useLocation,Link} from "react-router-dom";
// import Navbar from "./components/Navbar";import Footer from "./components/Footer";
// import Home from "./pages/Home";import Login from "./pages/Login";import Register from "./pages/Register";import Products from "./pages/Products";import ProductDetails from "./pages/ProductDetails";import BuyerDashboard from "./pages/BuyerDashboard";
// function Layout(){const location=useLocation();const auth=["/login","/register"].includes(location.pathname);return <>{!auth&&<Navbar/>}<Routes><Route path="/" element={<Home/>}/><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route path="/products" element={<Products/>}/><Route path="/products/:id" element={<ProductDetails/>}/><Route path="/dashboard" element={<BuyerDashboard/>}/><Route path="*" element={<main className="container not-found"><h1>Page not found</h1><Link to="/" className="button">Go home</Link></main>}/></Routes>{!auth&&<Footer/>}</>}
// export default function App(){return <BrowserRouter><Layout/></BrowserRouter>}


import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  Link,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import BuyerDashboard from "./pages/BuyerDashboard";

// Admin Module
import AdminModule from "./pages/AdminModule";

function Layout() {
  const location = useLocation();

  const auth = ["/login", "/register"].includes(location.pathname);
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {!auth && !isAdmin && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/dashboard" element={<BuyerDashboard />} />

        {/* Admin Module Route */}
        <Route path="/admin" element={<AdminModule />} />

        <Route
          path="*"
          element={
            <main className="container not-found">
              <h1>Page not found</h1>
              <Link to="/" className="button">
                Go home
              </Link>
            </main>
          }
        />
      </Routes>

      {!auth && !isAdmin && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
