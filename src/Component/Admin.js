import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

function Admin(){

     const{user} = useContext(ThemeContext);
    return(
        <>
            <p>Welcome Admin !!!</p>
        </>
    )
}

export default Admin;