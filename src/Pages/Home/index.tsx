import * as Styled from "./style";

import arte1 from '../../assets/arte1.png';
import arte2 from '../../assets/arte2.jpg';
import arte3 from '../../assets/arte3.jpg';
import arte4 from '../../assets/arte4.png';
import arte5 from '../../assets/arte5.png';
import { useEffect, useState } from "react";
import axios from "axios";

interface IProduct {
    id: string,
    namePhoto: string,
    title: string,
    description: string,
    amount: number,
    value: number
}

/*

tenho um listProducts que recebe dados da minha api, nela tem um array de objetos
nos objetos tem um campo o namePhoto, ele guarda uma string "arte1", "arte2", "arte3",
"arte4" ou "arte5"

e no front end eu tenho 5 imagens

import arte1 from '../../assets/arte1.png';
import arte2 from '../../assets/arte2.jpg';
import arte3 from '../../assets/arte3.jpg';
import arte4 from '../../assets/arte4.png';
import arte5 from '../../assets/arte5.png';

listProducts !== null ? listProducts.map((resp: IProduct) => (
    <li key={resp.id} >
        <img src={resp.namePhoto} alt="primeira arte" />
        <strong>{resp.title}</strong>
        <p>{resp.description}</p>
        <br />
        <p>R$ {resp.value}</p>
        <button>Comprar</button>
    </li>
)) 

tem alguma maneira de dizer que o resp.namePhoto é uma referencia dos imports, ou teria que fazer varios ifs ou switch


*/


export default function Home() {

    const [listProducts, setListProducts] = useState<IProduct[] | null>(null);

    const photoMap: Record<string, string> = {
        arte1,
        arte2,
        arte3,
        arte4,
        arte5,
    };

    /*
    
    id
    namePhoto
    title
    description
    quantidade

    adicionar
    
    retirar conforme a compra
        A função inicial do mercado livre pode ver se tem itens o suficiente para a compra
        
        o processamento do pagamento pode subtrair sobre a quantidade
   
    */


    useEffect(() => {

        async function getProduct() {

            const request = await axios.get("http://localhost:8080/v1/api/product/showcase");

            setListProducts(request.data.product);


        }

        getProduct();

    }, []);

    return (
        <Styled.Container>
            <ul>

                {
                    listProducts !== null ? listProducts.map((resp: IProduct) => (
                        <li key={resp.id} >
                            <div>
                                <img src={photoMap[resp.namePhoto]} alt={resp.title} />
                            </div>
                            
                            {/* <img src={resp.namePhoto} alt="primeira arte" /> */}
                            <strong>{resp.title}</strong>
                            <p>{resp.description}</p>
                            <br />
                            <p>R$ {resp.value}</p>
                            <button>Comprar</button>
                        </li>
                    )) : (
                        <>
                            <h1>Produtos não encontrados</h1>
                        </>)
                }
{/* 
                <li>
                    <img src={arte1} alt="primeira arte" />
                    <strong>Acumulo de artes</strong>
                    <p>Adquira esse exemplar de um conjunto de artes antiga juntas em uma só imagem</p>
                    <button>Comprar</button>
                </li>

                <li>
                    <img src={arte1} alt="primeira arte" />
                    <strong>Acumulo de artes</strong>
                    <p>Adquira esse exemplar de arte antiga e sofisticada</p>
                    <button>Comprar</button>
                </li>

                <li>
                    <img src={arte1} alt="primeira arte" />
                    <strong>Acumulo de artes</strong>
                    <p>Adquira esse exemplar de arte antiga e sofisticada</p>
                    <button>Comprar</button>
                </li>

                <li>
                    <img src={arte1} alt="primeira arte" />
                    <strong>Acumulo de artes</strong>
                    <p>Adquira esse exemplar de arte antiga e sofisticada</p>
                    <button>Comprar</button>
                </li>

                <li>
                    <img src={arte1} alt="primeira arte" />
                    <strong>Acumulo de artes</strong>
                    <p>Adquira esse exemplar de arte antiga e sofisticada</p>
                    <button>Comprar</button>
                </li> */}
            </ul>
        </Styled.Container>
    )
}