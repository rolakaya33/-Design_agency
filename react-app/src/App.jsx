
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavBar from "./components/NavBar";
import Cart from "./components/Cart";
import Home from "./components/Home";
import About from './components/About';
import TopNav from './TopNav';
import Contact from './components/Contact';
import Product from './components/Product';
import Find from './components/Find';
import ProductDetails from './components/ProductDetails';
import Wishlist from './components/Wishlist';
import Portfolio from './components/Portfolio';
import PortfolioDetails from './components/PortfolioDetails';
import ComingSoon from './components/ComingSoon';
import Error from './components/Error';
import BlogDefault from './components/BlogDefault';
import BlogGrid from './components/BlogGrid';
import { WishlistProvider } from './Context/wishlistContext.jsx';
import { CartProvider } from './Context/CartContext.jsx';

function App() {


  return (
    <>
  <CartProvider>
      <WishlistProvider>
      <Router>
        <TopNav />
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Product" element={<Product />} />
          <Route path="/Find" element={<Find />} />
          <Route path="/ProductDetails" element={<ProductDetails />} />
          <Route path="/Portfolio" element={<Portfolio />} />
          <Route path="/PortfolioDetails" element={<PortfolioDetails />} />
          <Route path="/ComingSoon" element={<ComingSoon />} />
          <Route path="/Error" element={<Error />} />
          <Route path="/BlogDefault" element={<BlogDefault />} />
          <Route path="/BlogGrid" element={<BlogGrid />} />
            <Route path="/Cart" element={<Cart />} />
          <Route path="/Wishlist" element={<Wishlist />} />
        </Routes>
      </Router>
      </WishlistProvider>
     </CartProvider>

    </>
  );
};

export default App
