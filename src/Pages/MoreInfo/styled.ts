import styled from "styled-components";

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    
    min-width: 100%;
    min-height: 100vh;

    padding: 20px;

    h1 {
        width: 100%;
        max-width: 740px;

        margin-bottom: 20px;
    }


    section {
        width: 100%;
        max-width: 700px;

        border: 1px solid rgba(50, 50, 50, .2);
        padding: 20px;
    }

    div {
        width: 100%;
        max-width: 1500px;
    }

    article, label {
        display: flex;
        flex-direction: column;
    }

    article {
        grid-gap: 20px;

        padding: 20px;
    }

    h2 {
        font-family: cursive,  Georgia, 'Times New Roman';
        font-size: 3rem;
    }

    img {
        width: 100%;
        background-color: red;
    }

    input {
        max-width: 100px;
    }

    button {
        padding: 15px;
        border: none;
        font-size: 1rem;
        font-weight: 700;
        cursor: pointer;
    }
`;
