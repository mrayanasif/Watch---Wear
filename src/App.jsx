import { useState, useEffect } from 'react' 
import './App.css'
import NavbarComp from './components/NavbarComp'
import SectionComp from './components/SectionComp'
import CollectionComp from './components/CollectionComp'
import FooterComp from './components/FooterComp'
import CardComp from './components/CardComp'
import axios from 'axios'

function App() {
  const [products, setProducts] = useState([])

  async function fetchProducts() {
    try {
      let res = await axios.get('https://fakestoreapi.com/products')
      setProducts(res.data) 
    } catch (error) {
      console.log(error)
    }
  }
  fetchProducts()

  return (
    <>
    {/* navbar start */}
      <NavbarComp />
      {/* navbar end */}

      {/* section start */}
      <SectionComp />
      {/* section end  */}

      {/* collectiiiiiiiiiiion start */}
            <CollectionComp />
      {/* collectiojn end */}


      {/* Api data fetch using axios */}
      <section className="api-card">
        {products.map((a) => {
          let { id, title, price, image, description } = a
          return (
            <CardComp title={title}price={price}img={image}desc={description} />
          )
        }
        )
          }
      </section>

      {/* footer */}
      <FooterComp />
       {/* footer end */}
    </>
  )
}

export default App