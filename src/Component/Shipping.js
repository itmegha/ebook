import { useState } from "react";
import axios from "axios";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Shipping(){
   const{user} = useContext(ThemeContext);
    console.log(user);
    
    const navigate = useNavigate();
    useEffect(()=>{
             let username = sessionStorage.getItem('username');
             if(user === ' ' || user === null){
                 navigate('/login');
             }
         },[])

   
    const[formdata,setformdata] =  useState({
       "fullname":'',
       "address":'',
       "city":'',
       "state":'',
       "zipcode":'',
       "phone":'',
       "email":''
    });

     const onsubmitHandler = (event)=>{
        event.preventDefault();
        try{
         axios.post('http://localhost:8080/product/shippingd',formdata);
        alert("done");
        setformdata({fullname:'',address:'',city:'',state:'',zipcode:'',phone:'',email:''});
        }
        catch(error){
            alert(error);
        }  
     }

     const handleChange = (event)=>{
       setformdata({
        ...formdata,
        [event.target.name]:event.target.value
       })
     }
    return(
       <>
                <form onSubmit={onsubmitHandler}>
  <div className="mb-3 mt-3">
    <label htmlFor="fullname" className="form-label">FullName :</label>
    <input type="text" className="form-control" id="fullname" 
    placeholder="Enter fullname" name="fullname" 
      value={formdata.fullname}  
      onChange={handleChange}
    />
  </div>
  <div className="mb-3">
    <label htmlFor="address" class="form-label">Address:</label>
    <input type="text" class="form-control" id="address" 
    placeholder="Enter Address" name="address" 
       value={formdata.address}  
      onChange={handleChange}  
    />
  </div>
    <div className="mb-3">
    <label htmlFor="city" class="form-label">City:</label>
    <input type="text" class="form-control" id="city" 
    placeholder="Enter City" name="password" 
       value={formdata.city}  
      onChange={handleChange}  
    />
  </div>
    <div className="mb-3">
    <label htmlFor="state" class="form-label">State : </label>
    <input type="text" class="form-control" id="state" 
    placeholder="Enter State" name="state" 
       value={formdata.state}  
      onChange={handleChange}  
    />
  </div>
   <div className="mb-3">
    <label htmlFor="text" class="form-label">Zipcode : </label>
    <input type="text" class="form-control" id="zipcode" 
    placeholder="Enter Zipcode" name="state" 
       value={formdata.zipcode}  
      onChange={handleChange}  
    />
  </div>
    <div className="mb-3">
    <label htmlFor="phone" class="form-label">Phone : </label>
    <input type="text" class="form-control" id="phone" 
    placeholder="Enter Phone" name="phone" 
       value={formdata.phone}  
      onChange={handleChange}  
    />
  </div>
    <div className="mb-3">
    <label htmlFor="email" class="form-label">Email : </label>
    <input type="email" class="form-control" id="email" 
    placeholder="Enter Email" 
       value={user.username}  
      onChange={handleChange}  
    />
  </div>
  
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
       </>
    )
}
export default Shipping;