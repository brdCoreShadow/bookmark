import styled from "@emotion/styled";
import type { ILocation } from "../../utils/types";

export const List = styled.ul<ILocation>`
  @media (min-width: 1280px) {
    display: flex;
    flex-direction: row;
    align-items: center;

    margin-right: 48px;
    margin-left: 64px;
  }
`;

export const Item = styled.li<ILocation>`
  &:not(:last-of-type) {
    margin-bottom: 32px;

    @media (min-width: 1280px) {
      margin-bottom: 0;
      margin-right: 48px;
    }
  }

  & > a {
    text-transform: uppercase;

    font-size: 15px;
    line-height: 1.1;
    letter-spacing: 1.73px;

    color: #fff;

    transition: color 0.3s;

    @media (min-width: 1280px) {
      font-size: 13px;
      line-height: 1.3;
      letter-spacing: 1.5px;

      color: ${({location}) => location === "deskHeader" ? "#242a45" : "#fff"}
    }

    &:hover,
    &:focus,
    &:active {
      cursor: pointer;

      color: #fa5959;

      transition: color 0.3s;
    }
  }
`;
