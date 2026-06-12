import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom'

import * as Styled from './styled';

import arte1 from '../../assets/arte1.png';
import arte2 from '../../assets/arte2.jpg';
import arte3 from '../../assets/arte3.jpg';
import arte4 from '../../assets/arte4.png';
import arte5 from '../../assets/arte5.png';

import axios from 'axios';
import type { IProduct } from '../../config/interfaces';

export default function MoreInfo() {

    const [amount, setAmount] = useState<number>(1);
    const [product, setProduct] = useState<null | IProduct>(null);

    const navigate = useNavigate();
    const { id } = useParams();

    const photoMap: Record<string, string> = {
            arte1,
            arte2,
            arte3,
            arte4,
            arte5,
        };

    useEffect(() => {

        async function getData() {
            const request = await axios.get("http://localhost:8080/v1/api/product/" + id);
            setProduct(request.data);

        }

        getData();

    }, []);

    function  inputAmount(e: number) {
        if (product && e <= product.amount && e > 0) {
            setAmount(e);
        }
    }

    function nextPage(url: string) {
        setTimeout(() => {
            navigate(url)
        }, 700);
    }

    return (
        <Styled.Container>
            <h1>Mais informações</h1>
            <section>

                
                {
                    product ? (
                        <article>
                            <h2>{product.title}</h2>
                            <img src={photoMap[product.namePhoto]} alt="" />
                            <span>Quantidade: {product.amount}</span>
                            <p>{product.description}</p>
                            <label htmlFor="amount">
                                Quantidade
                                <input
                                    type="number"
                                    name="amount"
                                    id="amount"

                                    value={amount}
                                    onChange={(e) => inputAmount(Number(e.target.value))}
                                />
                            </label>

                            <strong>
                                R$ {product.value * amount}
                            </strong>

                            <button onClick={() => nextPage(`/checkout/${id}/${amount}`)} >Comprar</button>
                        </article>
                    ) : (<></>)
                }

            </section>
        </Styled.Container>
    )
}
