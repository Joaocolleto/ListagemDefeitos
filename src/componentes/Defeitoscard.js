import { useState } from "react";

export default function DefeitosCard({ defeitos }) {
    const [quantidade, setQuantidade] = useState(defeitos.quantidade); 

    let mudarQuantidade = () => {
        setQuantidade(quantidade + 1);  
    };

    return (
        <div className="cardpai">
        <div className="card">
            <h2 className="tituloname">{defeitos.defeito}</h2>  
            <p className="quantia">{quantidade}</p>  
            <button className="botao" onClick={mudarQuantidade}>Adicionar</button>  
        </div>
        </div>
    );
}
