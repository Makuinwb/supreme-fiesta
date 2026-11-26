import {useState} from "react";
function Nuevo(params) 
{
    const [contador,setContador]=useState(0);
    const sumar = () =>
    {
        setContador(contador + 1);
    }

 return(
    <div>
        <h1>Contador de Joaquin  Alanoca</h1>
        <h2>{contador}</h2>
        <button onClick={sumar}>
            Clik para aumentar el contador
        </button>        
          
    </div>

 );   
}
export default Nuevo;