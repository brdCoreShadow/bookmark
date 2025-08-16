import styled from "@emotion/styled";

import bgBookmark from "../../assets/images/bgBookmark.png";

export const BookmarkCon = styled.div`
  margin-bottom: 76px;

  @media (min-width: 1280px) {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;

    margin-bottom: 238px;
  }
`;

export const PicThumb = styled.div`
  position: relative;

  display: inline-block;
  width: 311px;

  margin-bottom: 70px;
  margin-left: auto;
  margin-right: auto;

  @media (min-width: 1280px) {
    width: 536px;
  }

  &::before {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: -1;

    transform: translate(-20%, 12%);

    display: inline-block;
    width: 270px;
    height: 203px;
    content: "";

    background-image: url(${bgBookmark});

    @media (min-width: 1280px) {
      transform: translate(-20%, 24%);
    }
  }
`;

export const ContentCon = styled.div`
  text-align: center;

  @media (min-width: 1280px) {
    width: 445px;

    text-align: left;
  }

  & > h3 {
    font-size: 24px;
    line-height: 2.2;
    font-weight: 500;
    letter-spacing: -0.08px;

    color: #242a45;

    @media (min-width: 1280px) {
      margin-bottom: 16px;

      font-size: 32px;
      line-height: 1.6;
      letter-spacing: -0.1px;
    }
  }

  & > p {
    margin-bottom: 16px;

    font-size: 15px;
    line-height: 1.7;

    opacity: 0.5;

    @media (min-width: 1280px){
        margin-bottom: 32px;

        font-size: 18px;
        line-height: 1.6;
    }
  }

  & > button {
    padding-top: 10px;
    padding-bottom: 10px;
    padding-left: 24px;
    padding-right: 24px;

    font-size: 14px;
    font-weight: 500;
    line-height: 2;
    letter-spacing: 0.25px;

    color: #fff;

    background-color: #5267df;

    border-radius: 6px;

    transition: all 0.3s;

    &:active,
    &:hover,
    &:focus {
      cursor: pointer;

      color: #5267df;

      background-color: #fff;

      border: 1px solid #5267df;

      transition: all 0.3s;
    }
  }
`;
