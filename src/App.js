import { Routes, Route } from "react-router-dom";

import Home from "./Home";
import Login from "./Login";
import Signup from "./SignupPage";
import ProductDetails from "./ProductDetails";

function App() {
  return (
    <>
      <Routes>
         
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

     
      </Routes>
    </>
  );
}

export default App;

