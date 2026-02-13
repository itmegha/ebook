import { useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ProductD(){
         const{user,userId} = useContext(ThemeContext);
          const params = useParams();
   
 const navigate = useNavigate();
      useEffect(()=>{
          let username = sessionStorage.getItem('username');
          if(user === ' ' || user === null){
              navigate('/login');
          }
      },[])
    
    const[data,setProduct] = useState(null);
    console.log(data);
 

    useEffect(()=>{
      axios.get(`http://localhost:8080/product/product/${params.pid}`)
      .then((response)=>setProduct(response.data));
      
    },[]);


 const mycart = (productId) => {
    axios.post(`http://localhost:8080/product/addtocart?uid=${userId}&pid=${productId}`)
    .then(() => {
      alert("Added to cart!");
    })
    .catch(err => console.error(err));
  };

    return(<>
    {
        data && 
         <div className="card card12" style={{width:300}}>
            <img className="card-img-top" src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQNE4xZlAZZJ3unMnS9eWy_5SQRkL6Pq9F9mB_ajKsDUcJyczP5LEmXXK6mPxgm33RjMJVbleVI8OGn9wGLaus1bSGKYCBVIxnEX-9LFXzfJNarGA3wRL96" alt="Card image" />
            <div className="card-body">
             <h4 className="card-title">{data.id}   
              <p>{user.username.id}</p></h4>
             <p className="card-text">{data.title}</p>
              <p className="card-text">{data.category}</p>
              <p className="card-text">{data.price}</p>
               <button
               className="btn btn-success"

                onClick={()=>
                 mycart(data.id)
               }
               >AddToCart</button>
              
             </div>
            </div>
    }
        
    </>)
}

export default ProductD;