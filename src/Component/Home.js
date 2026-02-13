import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import Product from "./Product";


function Home(){
 const {product,setUrl} =  useContext(ThemeContext);
 console.log(product);
    return(
      <>
      <div className="cat">
      <button className="btn btn-link"
       onClick={()=>setUrl(`http://localhost:8080/product/getProducts`)}
      >All</button>
        <button className="btn btn-link"
         onClick={()=>setUrl(`http://localhost:8080/product/getByCategory?category=bags`)}
        >Bags</button>
         <button className="btn btn-link"
          onClick={()=>setUrl(`http://localhost:8080/product/getByCategory?category=shoes`)}
         >Shoes</button>
          <button className="btn btn-link"
          onClick={()=>setUrl(`http://localhost:8080/product/getByCategory?category=cloths`)}
          >Cloth</button>
           <button className="btn btn-link"
            onClick={()=>setUrl(`http://localhost:8080/product/getByCategory?category=watch`)}
           >Electronics</button>
            <button className="btn btn-link"
             onClick={()=>setUrl(`http://localhost:8080/product/getByCategory?category=cosmetics`)}
            >Cosmetics</button>
              <button className="btn btn-link"
             onClick={()=>setUrl(`http://localhost:8080/product/getPBrange?min=20000&max=60000`)}
            >20k-60k</button>
      </div>
      
      <div className="flex1">
      {
        
        product && product.map((p,ind)=>{
          return(<Product prod = {p} key={ind} />)
        }) 
      }
       </div>
      </>
    )
}
export default Home;

// npm i bootstrap