import { Route, Routes } from "react-router-dom";
import './App.css';

import AboutUs from './components/aboutus/aboutUs';
import BusinessCards from './components/businessCards/businessCards';
import ItemCategories from './components/categories/itemCategories';
import Footer from './components/footer/Footer';
import Navbar from './components/header/Navbar';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Home Page */}
        <Route 
          path="/" 
          element={
            <>
              <BusinessCards />
              <AboutUs />
              <ItemCategories />
            </>
          } 
        />

        {/* Services Page */}
        <Route path="/service" element={<ItemCategories />} />

        {/* About Page */}
        <Route path="/about" element={<AboutUs />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
