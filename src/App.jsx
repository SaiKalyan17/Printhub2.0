import './App.css'
import BusinessCards from './components/businesscards/businessCards'
import ItemCategories from './components/categories/itemCategories'
import Footer from './components/footer/Footer'
import Navbar from './components/header/Navbar'

function App() {
  return (
    <>
    <Navbar />
    <BusinessCards />
    <ItemCategories />
    <Footer />
    </>
    
  )
}

export default App
