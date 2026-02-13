import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";
import Shipping from "./Shipping";


function Cart(){
         const{user,userId} = useContext(ThemeContext);
          const navigate = useNavigate();
      useEffect(()=>{
          let username = sessionStorage.getItem('username');
          if(user === ' ' || user === null){
              navigate('/login');
          }
      },[])

   const [product,setProduct] = useState([]);

   console.log(product);
   const fetchCart = ()=>{
      axios.get(`http://localhost:8080/product/showCart?id=${userId}`)
      .then((res) => {
        // Add quantity field to each item
        const updatedCart = res.data.map(item => ({
          ...item,
          quantity: item.quantity
          
        }));
        setProduct(updatedCart);
      })
      .catch(err => console.error(err));
   }
   console.log(product);
    useEffect(() => {
      if(userId)
    fetchCart(); // Initial load
  }, [userId]);

     
    console.log(product);

    const incrementQty = (index) => {
    const updatedCart = [...product];
    updatedCart[index].quantity += 1;
    setProduct(updatedCart);
  };

  // Decrease quantity
  const decrementQty = (index) => {
    const updatedCart = [...product];
    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
      setProduct(updatedCart);
    }
  };
    
   const[total,setTotal] = useState(0);

    const grandTotal = product.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );

  useEffect(()=>{
     setTotal(grandTotal)
  },[grandTotal])


// create-order
    const createOr = async () => {
      alert("order created");
    try {
      const  {data}  = await axios.post("http://localhost:8080/product/create-order",{total},{
        headers: {
          'Content-Type': 'application/json',
        },
      });
       console.log(data);
       
      const options = {
        key: "rzp_test_RsxBPi44tfgxPg", // from Razorpay Dashboard
        amount: data.amount,
        currency: data.currency,
        name: "Ebook",
        description: "Test Transaction",
        order_id: data.id,
        handler: function (response) {
          alert("Payment successful");
          console.log("Payment ID:", response.razorpay_payment_id);
          console.log("Order ID:", response.razorpay_order_id);
          console.log("Signature:", response.razorpay_signature);

          // TODO: verify signature on backend
        },
        prefill: {
          name: "Test User",
          email: "test@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#3399cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      alert("done");
      deleteCart(userId);
    } catch (err) {
      console.error(err);
      alert("Payment initiation failed");
    }
  };

    const deleteCart = (userid)=>{
        axios.post(`http://localhost:8080/product/deleteCart/${userid}`);
        setProduct([]);
    }

    const deleteItem = async (itemId) => {
    try {
      const res = await axios.delete(
      `http://localhost:8080/product/deleteItem/${itemId}`
      );

      alert(res.data.message);

     // Update UI without reloading
      setProduct((prev) =>
        prev.filter((item) => item.id !== itemId)
      );

  } catch (error) {
    console.error(error);
    alert("Failed to remove item");
  }
};


    return(
        <>
            <p>This is cart</p>
             <table border={"2"} className="table table-hover">
          <tr>
            <th>Id</th>
            <th>ProductName</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price</th>
             <th></th>
             <th colSpan={2}>Total</th>
             <th colSpan={2}>Action</th>
            </tr>
            {
                product && product.map((d,ind)=>{
                    return(
            <tr>
            <td>{ind+1}</td>
            <td>{d.product.title}</td>
             <td>{d.product.category}</td>
             <td>{d.product.quantity}</td>
            <td>{d.product.price}</td>
                 <td>
                      <button onClick={() => decrementQty(ind)}
                      className="btn btn-success"
                      >-</button>
                <span style={{ margin: "0 10px" }}>{d.quantity}</span>
                {
                  d.quantity<d.product.quantity?
                  (
                       <button onClick={() => incrementQty(ind)}
                className="btn btn-success"
                >+</button> 
                  ):
                  (
                     <button onClick={() => incrementQty(ind)}
                className="btn btn-success disabled" 
                >+</button>
                  )
                }
                </td>

                        <td>{d.quantity * d.product.price}</td>
                        <td>
                        <button onClick={()=>deleteItem(d.id)}>
                          remove
                        </button>
                        </td>
            </tr>
                    )
                })
            }
          </table>
          <h4>Grand Total: ₹ {grandTotal}</h4>
          <button
          onClick={createOr}
          >
           CheckOut
          </button>
          <br/><br/>
          <h1 style={{textAlign:"center"}}>Shipping Details</h1>
          <Shipping/>
        </>
    )
}

export default Cart;