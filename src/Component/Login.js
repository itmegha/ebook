import { use, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import { useContext } from "react";
function Login(){

    const {login,getId} = useContext(ThemeContext);

    const naviate = useNavigate();
    useEffect(() => {
  const token = localStorage.getItem("token");

  if(token){
    axios.get("http://localhost:8080/user/gettoken", {
      headers: {
        Authorization: `Bearer${token}`
      }
    })
    .then(res => console.log(res.data))
    .catch(err => console.error(err));
  }
}, []);

    const[formdata,setFormdata] = useState({
        username:'',
        password:'',
      
     });

    //     const msg = {
    //               to : formdata.username,
    //               subject : "login to ebook",
    //               message : "You have logged in ." 
    //  };

    //  const sendEmail = ()=>{
    //    try{
    //      axios.post('http://localhost:8080/user/send',msg);

    //     alert("mail send");
    //     }
    //     catch(error){
    //         alert(error);
    //     }  
    //  }


  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const res = await axios.post(
        "http://localhost:8080/user/login",
        formdata
      );
      const { jwt, user } = res.data;

      localStorage.setItem("jwt", jwt);
      sessionStorage.setItem("user", JSON.stringify(user));
      sessionStorage.setItem("userRole", JSON.stringify(user.role));
      sessionStorage.setItem("userId", JSON.stringify(user.id));
      localStorage.setItem(
        "user",
        JSON.stringify({
          name: user.username,
          email: user.email,
          id: user.id,
          token: res.data
        }))
      // const userId = sessionStorage.getItem("userId");

      // console.log(userId);
      // SAVE TOKEN
      // localStorage.setItem("token", res.data)
        if (user.role === "ADMIN") naviate("/admin");
      else {
          alert("done");
      login(formdata.username);
      getId(sessionStorage.getItem("userId"))
      console.log(sessionStorage.getItem("userId"));
        //  sendEmail();
      naviate("/home");
      // CLEAR FORM
        setFormdata({ username: "", password: "" });
      }
    }
     catch (error) {
      alert("Invalid credentials");
      console.error(error);
    }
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
                  <div className="row">
            <div className="col-md-4"></div>
            <div className="col-md-4 reg">
                <form onSubmit={handleSubmit}>
  <div className="mb-3 mt-3">
    <label htmlFor="username" className="form-label">Username :</label>
    <input type="text" className="form-control" id="username" 
    placeholder="Enter username" name="username" 
      value={formdata.username}  
      onChange={handleChange}
    />
  </div>
    <div className="mb-3">
    <label htmlFor="password" className="form-label">Password:</label>
    <input type="password" className="form-control" id="password" 
    placeholder="Enter Password" name="password" 
       value={formdata.password}  
      onChange={handleChange}  
    />
  </div>
  <button type="submit" className="btn btn-primary">Submit</button>
</form>
            </div>
            <div className="col-md-4"></div>
        </div>
        </>
    )
}
export default Login;