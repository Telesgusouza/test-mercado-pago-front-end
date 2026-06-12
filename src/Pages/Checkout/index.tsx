import * as Styled from './style';

import { useEffect, useState } from 'react';
import { initMercadoPago, Payment } from '@mercadopago/sdk-react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

interface IPayment {
  paymentType: string,
  selectedPaymentMethod: string,
  formData: {
    token: string,
    issuer_id: string,
    payment_method_id: string,
    transaction_amount: number,
    installments: number,
    payer: {
      email: string,
      identification: {
        type: string,
        number: string
      }
    }
  }
}

initMercadoPago(import.meta.env.VITE_MERCADO_LIVRE_TOKEN);

export default function Checkout() {

  const [idPreference, setIdPreference] = useState<null | string>(null);
  const [qrCodebase64, setQrCodebase64] = useState<null | string>(null);

  const { id, amount } = useParams();

  const navigate = useNavigate();

  useEffect(() => {

    async function getData() {
      const request = await axios.post("http://localhost:8080/v1/api/mercadopago");

      setIdPreference(request.data.id);

    }

    getData();

  }, []);


  async function submit(e: IPayment) {

    if (e.formData.payment_method_id == "pix") {
      submitPaymetPix(e)
    } else {
      submitPaymet(e)
    }

  }

  async function submitPaymet(e: IPayment) {

    try {
      const request = await axios.post("http://localhost:8080/v1/api/mercadopago/payment/" + id, {
        token: e.formData.token,
        paymentMethodId: e.formData.payment_method_id,
        email: e.formData.payer.email,
        amount: amount
      })

      if (request.data.status == "approved"
        && request.data.statusDetail == "accredited"
      ) {
        alert("Compra aprovada");

        setTimeout(() => {
          navigate("/");
        }, 700);

      }
    } catch (e) {
      console.error(e)
    }

  }

  async function submitPaymetPix(e: IPayment) {

    setQrCodebase64(null);

    try {
      const request = await axios.post("http://localhost:8080/v1/api/mercadopago/payment/pix", {
        token: e.formData.token,
        paymentMethodId: e.formData.payment_method_id,
        email: e.formData.payer.email
      })

      setQrCodebase64(request.data)

    } catch (e) {
      console.error(e)
    }
  }


  // .status
  // .statusDetail

  // .authorizationCode

  // id??

  // .transactionAmount

  // feeDetails

  return (
    <Styled.Container>
      {
        idPreference !== null &&
        <Payment
          initialization={{
            amount: 1, // valor da compra
            preferenceId: idPreference // gerado pelo backend
          }}
          customization={{
            visual: {
              style: {
                theme: 'default' // pode ser 'default', 'dark', etc.
              }
            },
            paymentMethods: {
              creditCard: 'all',   // aceita todos os cartões

              bankTransfer: 'all',
              prepaidCard: 'all',

              ticket: 'all'        // aceita todos os boletos

            }
          }}
          onSubmit={async (param) => {
            // console.log(param);
            submit(param)
          }}
        />
      }

      {qrCodebase64 && (
        <img src={`data:image/png;base64,${qrCodebase64}`} className='qrcode' alt="" />
      )}
    </Styled.Container>
  );
}
