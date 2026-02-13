import { useState } from "react";
import axios, { AxiosError } from "axios";
import { useNavigate } from "react-router-dom";

function Reg(){

  const navigate = useNavigate();
   const[formdata,setFormdata] = useState({
        username:'',
        password:'',
        role:''
     });
  
     const[username,setUsername] = useState('');
     const [step,setStep]  = useState(1);
      const [otp, setOtp] = useState("");

     const handleSubmit = (event)=>{
       event.preventDefault();
        try{
         axios.post('http://localhost:8080/user/saveu',formdata);
        // sendEmail();
        setUsername(formdata.username);
        setFormdata({username:'',password:'',role:''});
         setStep(2);
        }
        catch(err){
            //  console.error("Error:", response.data.error);

            alert(AxiosError.message);
        }  
     }

      const verifyOtp = async () => {
    await axios.post("http://localhost:8080/user/verify-otp", {
      username: username,
      otp: otp,
    })
    .catch((err)=>console.log(err));
    
    alert("Registration successful");
     setFormdata({username:'',password:'',role:''});
     navigate("/login");
  };

     const handleChange = (event)=>{
         setFormdata(
          {
            ...formdata,
            [event.target.name]:event.target.value
          }
         ) 
     }
    return(
       <>
       {step === 1 && (
         <>
        <div className="row">
           <div className="col-sm-4"></div>
           <div className="col-sm-4 reg" >

               <form onSubmit={handleSubmit}>
  <div className="mb-3 mt-3">
    <label htmlFor="username" className="form-label">Username : </label>
    <input type="text"
     className="form-control"
      id="username" 
      placeholder="Enter Username"
       name="username"
       value={formdata.username}
       onChange={handleChange}
        />
  </div>
 
    <div className="mb-3">
    <label htmlFor="password" className="form-label">Password:</label>
    <input type="password"
     className="form-control"
      id="password"
       placeholder="Enter password"
        name="password"
         value={formdata.password}
       onChange={handleChange}
         />
  </div>
  <div className="mb-3">
    <label htmlFor="role" className="form-label">Role:</label>
    <input type="role"
     className="form-control"
      id="role"
       placeholder="Enter Role"
        name="role"
         value={formdata.role}
       onChange={handleChange}
         />
  </div>
  
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
           </div>
           <div className="col-sm-4"></div>
        </div>
        </>
       )}
       
       {step === 2 && (
         <>
         <div className="otp">
           <input 
            className="form-control-sm" 
           placeholder="Enter OTP" onChange={e => setOtp(e.target.value)} 
           />
          <button 
          onClick={verifyOtp}
          className="btn btn-success"
          >Verify OTP</button>
          </div>
         </>
       )}  
        </>
    )
}

export default Reg;