
import { useContext, useEffect } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import axios from "axios";


function Logout(){
    const{logout} = useContext(ThemeContext);

    useEffect(()=>{
      axios.get('http://localhost:8080/user/logout');
    },[])
    return(
        <>
           {logout()}
        </>
       
    );
}
export default Logout