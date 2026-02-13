import { Link } from "react-router-dom";

function Product({prod}){
    // console.log(props);
    return(
        <>
          <div className="card" style={{width:300}} id="card">
  <img className="card-img-top" src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQNE4xZlAZZJ3unMnS9eWy_5SQRkL6Pq9F9mB_ajKsDUcJyczP5LEmXXK6mPxgm33RjMJVbleVI8OGn9wGLaus1bSGKYCBVIxnEX-9LFXzfJNarGA3wRL96" alt="Card image" />
  <div className="card-body">
    <h4 className="card-title">{prod.title}</h4>
    <p className="card-text">{prod.category}</p>
     <p className="card-text">{prod.price}</p>
     <Link to={`/product/${prod.id}`}>ReadMore</Link>
  </div>
</div>

        </>
    )
}
export default Product;