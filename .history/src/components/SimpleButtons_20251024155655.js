import styled, { css } from "styled-components";

export const Button = styled.button`
    display: inline-block;
    padding: 0.5em 1.5em;
    text-transform: uppercase;
    font: inherit;
    width: 10.5rem;
    height: 2rem;
    border: none;
    appearance: none;
    cursor: pointer;

    ${(props) =>
        props.edit &&
        css`
            background: #87ceeb;
            color: #ffffff;
            border: 2px solid #5dade2;
        `}

    ${(props) =>
        props.delete &&
        css`
            background: #b2395b;
            color: #ffffff;
        `}
`;
