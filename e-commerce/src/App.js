import React from "react";
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Footer from "./components/Footer/Footer";

import Navbar from "./components/Navbar/Navbar";
import LoginSignup from "./Pages/LoginSignup";
import Shop from "./Pages/Shop";
import ShopCategory from "./Pages/ShopCategory";
import men_banner from"./components/Assets/banner_mens.png";
import women_banner from"./components/Assets/banner_women.png";
import kid_banner from "./components/Assets/banner_kids.png";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";

function App() {
  return (
<>
<BrowserRouter>
<Navbar/>

<Routes>
  <Route path='/'element ={<Shop/>}/>
  <Route path="/mens" element={<ShopCategory banner={men_banner} category="men"/>}/>
    <Route path="/women" element={<ShopCategory banner={women_banner} category="women"/>}/>
    <Route path="/kids" element={<ShopCategory banner={kid_banner} category="kid"/>}/>
  <Route path="/product" element={<Product/>}>
  <Route path=":productId" element={<Product/>}/>
  </Route>
    <Route path="/cart"element={<Cart/>}/>
  <Route path="/Login"element={<LoginSignup/>}/>
</Routes>
<Footer/>
</BrowserRouter>


</>
  );
}

export default App;