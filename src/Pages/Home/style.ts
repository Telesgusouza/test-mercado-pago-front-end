import styled from "styled-components";

export const Container = styled.section`
    ul {
        width: fit-content;
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        grid-gap: 30px;

        margin: 50px auto;
    }

    li {
        display: flex;
        flex-direction: column;
        grid-gap: 15px;

        width: 100%;
        max-width: 350px;

        border: 1px solid rgba(50, 50, 50, .2);
        padding: 20px;
    }

    strong {
        font-family: cursive,  Georgia, 'Times New Roman';
        font-size: 1.9rem;
    }

    p {
        font-size: 1.1rem;
    }

    div {
        background-color: gray;
        overflow: hidden;
        width: 100%;
        height: 190px;
    }

    img {
        width: 100%;
    }

    button {
        border: none;
        padding: 13px 20px;
        font-weight: 700;
        
        font-size: 1rem;

        cursor: pointer;
    }
`;