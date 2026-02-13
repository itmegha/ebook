import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

function ThemeProvider(props){

    const [user, setUser] = useState(null); 

    const[userId,setUserId] = useState(0);

    const getId = (id)=>{
        setUserId(id);
    }

  const login = (username) => {
    setUser({ username });
    console.log(username);
  };

  const logout = () => {
    setUser(null);
  };

    const[product,setProduct]  = useState([]);
    const [url,setUrl] = useState('http://localhost:8080/product/getProducts');

    //  const searchName = (proName)=>{
    //     axios.get(`http://localhost:8080/product/search?keyword=${proName}`)
    //   .then(respose=>setProduct(respose.data));
    //  }


    useEffect(()=>{
      axios.get(url)
      .then(res=>setProduct(res.data))
      .catch(err=>console.log(err));
    },[url])

    return(
        <>
            <ThemeContext value={{product,setUrl,user,login,logout,getId,userId}}>
                 {props.children}
            </ThemeContext>
        </>
    )
}

export default ThemeProvider;