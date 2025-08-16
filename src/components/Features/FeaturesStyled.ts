import styled from "@emotion/styled";
import type { IStyledProps } from "../../utils/types";

export const FeaturesCon = styled.div`
  margin-bottom: 72px;

  @media (min-width: 1280px) {
    width: 50%;

    margin-left: auto;
    margin-right: auto;
  }
`;

export const ContentCon = styled.div`
  margin-bottom: 40px;

  text-align: center;

  @media (min-width: 1280px) {
    margin-bottom: 72px;
  }

  & > h3 {
    font-size: 24px;
    line-height: 2.2;
    letter-spacing: -0.08px;
    font-weight: 500;

    color: #242a45;

    @media (min-width: 1280px) {
      margin-bottom: 16px;

      font-size: 32px;
      line-height: 1.6;
      letter-spacing: -0.1px;
    }
  }

  & > p {
    font-size: 15px;
    line-height: 1.7;

    color: #242a45;

    opacity: 0.5;

    @media (min-width: 1280px) {
      font-size: 18px;
      line-height: 1.6;
    }
  }
`;

export const List = styled.ul`
  @media (min-width: 1280px) {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
  }
`;

export const Item = styled.li<IStyledProps>`
  padding-top: 20px;

  text-align: center;

  border-bottom: 1px solid rgba(36, 42, 69, 0.1);

  @media (min-width: 1280px) {
    padding-top: 0;
  }

  &:first-of-type {
    border-top: 1px solid rgba(36, 42, 69, 0.1);

    @media (min-width: 1280px) {
      border-top: none;
    }
  }

  & > button {
    width: 143px;

    padding-bottom: 16px;

    font-size: 16px;
    line-height: 1.1;
    letter-spacing: 0.53px;

    color: #242a45;

    background-color: transparent;

    border-bottom: ${({ isChecked }) =>
      isChecked ? "1px solid #FA5959" : null};
    transition: color 0.3s;

    @media (min-width: 1280px) {
      width: 243px;

      padding-bottom: 28px;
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
