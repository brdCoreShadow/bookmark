import styled from "@emotion/styled";

import bgIntroMob from "../../assets/images/bgIntroMob.png";

export const IntroCon = styled.div`
  margin-bottom: 140px;

  @media (min-width: 1280px) {
    display: flex;
    flex-direction: row-reverse;
    align-items: center;
    justify-content: space-between;

    margin-bottom: 180px;
  }
`;

export const PicThumb = styled.div`
  position: relative;

  padding-bottom: 94px;

  @media (min-width: 1280px) {
    padding-bottom: 0;
  }

  & > img {
    width: 313px;
    height: 209px;

    margin-left: auto;
    margin-right: auto;

    @media (min-width: 1280px) {
      width: 579px;
      height: 386px;
    }
  }

  &::after {
    position: absolute;
    bottom: 0;
    right: 0;
    z-index: -1;

    transform: translate(100px, -50px);

    display: inline-block;

    width: 313px;
    height: 209px;

    content: "";

    background-image: url(${bgIntroMob});
    background-repeat: no-repeat;

    @media (min-width: 1280px) {
      transform: translate(100px, 0);
    }
  }
`;

export const ContentCon = styled.div`
  text-align: center;

  @media (min-width: 1280px) {
    width: 38%;

    text-align: left;
  }
  & > h3 {
    margin-bottom: 16px;

    font-size: 30px;
    line-height: 1.3;
    letter-spacing: -0.09px;
    font-weight: 500;

    color: #242a45;

    @media (min-width: 1280px){
        margin-bottom: 24px;

        font-size: 48px;
        line-height: 1.08;
        letter-spacing: -0.15px;
    }
  }

  & > p {
    margin-bottom: 16px;

    font-size: 15px;
    line-height: 1.7;

    color: #242a45;

    opacity: 0.5;

    @media (min-width: 1280px){
        margin-bottom: 32px;

        font-size: 18px;
        line-height: 1.6;
    }
  }
`;

export const BtnCon = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  & > button:first-of-type {
    margin-right: 14px;

    padding-top: 10px;
    padding-bottom: 10px;
    padding-left: 16px;
    padding-right: 16px;

    color: #fff;

    background-color: #5267df;

    border-radius: 6px;

    box-shadow: 0 20px 25px rgba(0, 0, 0, 0.2), 0 10px 10px rgba(0, 0, 0, 0.15);

    transition: all 0.3s;

    @media (min-width: 1280px){
        margin-right: 16px;

        padding-left: 24px;
        padding-right: 24px;

        font-size: 14px;
        line-height: 2;
        font-weight: 500;
    }

    &:hover,
    &:focus,
    &:active {
      cursor: pointer;

      color: #5267df;

      background-color: #fff;

      border: 1px solid #5267df;

      transition: all 0.3s;
    }
  }

  & > button:last-of-type {
    padding-top: 10px;
    padding-bottom: 10px;
    padding-left: 16px;
    padding-right: 16px;

    color: #242a45;

    background-color: #f7f7f7;

    border-radius: 6px;

    box-shadow: 0 20px 25px rgba(0, 0, 0, 0.2), 0 10px 10px rgba(0, 0, 0, 0.15);
    transition: all 0.3s;

@media (min-width: 1280px){
        padding-left: 24px;
        padding-right: 24px;

        font-size: 14px;
        line-height: 2;
        font-weight: 500;
    }

    &:hover,
    &:focus,
    &:active {
      background-color: #fff;

      border: 1px solid #242a45;

      transition: all 0.3s;
    }
  }
`;
