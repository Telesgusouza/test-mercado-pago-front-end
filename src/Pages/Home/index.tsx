
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import * as Styled from "./style";

import arte1 from '../../assets/arte1.png';
import arte2 from '../../assets/arte2.jpg';
import arte3 from '../../assets/arte3.jpg';
import arte4 from '../../assets/arte4.png';
import arte5 from '../../assets/arte5.png';
import type { IProduct } from "../../config/interfaces";


export default function Home() {

    const [listProducts, setListProducts] = useState<IProduct[] | null>(null);
    
    const navigate = useNavigate();

    const photoMap: Record<string, string> = {
        arte1,
        arte2,
        arte3,
        arte4,
        arte5,
    };

    useEffect(() => {

        async function getProduct() {

            const request = await axios.get("http://localhost:8080/v1/api/product/showcase");

            setListProducts(request.data.product);


        }

        getProduct();

    }, []);

    function nextPage(id: string) {

        setTimeout(() => {
            navigate("/more_info/"+id)
        }, 500);

    }

    return (
        <Styled.Container>
            <ul>

                {
                    listProducts !== null ? listProducts.map((resp: IProduct) => resp.amount > 0 && (
                        
                        <li key={resp.id} >
                            <div>
                                <img src={photoMap[resp.namePhoto]} alt={resp.title} />
                            </div>
                            
                            <strong>{resp.title}</strong>
                            <p>{resp.description}</p>
                            <br />
                            <p>R$ {resp.value}</p>
                            <button onClick={() => nextPage(resp.id)} >Comprar</button>
                        </li>
                    )) : (
                        <>
                            <h1>Produtos não encontrados</h1>
                        </>)
                }

            </ul>
        </Styled.Container>
    )
}