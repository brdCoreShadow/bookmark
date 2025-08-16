import styled from "@emotion/styled";
import type { ILocation } from "../../utils/types";

export const LogoCon = styled.div<ILocation>`
display: flex;
flex-direction: row;
align-items: center;
justify-content: flex-start;

text-transform: uppercase;
font-weight: 600;

color: ${({location}) => location === "header" ? "#242A45" : "#fff"};

& > img{
    width: 25px;
    height: 25px;

    margin-right: 12px;
}
`