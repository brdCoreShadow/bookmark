import styled from "@emotion/styled";

export const FAQCon = styled.div`
  margin-bottom: 124px;

  text-align: center;

  @media (min-width: 1280px) {
    width: 540px;

    margin-bottom: 148px;
    margin-left: auto;
    margin-right: auto;
  }
`;

export const ContentCon = styled.div`
  margin-bottom: 64px;

  text-align: center;

  & > h3 {
    margin-bottom: 16px;

    font-size: 24px;
    line-height: 1.3;
    font-weight: 500;
    letter-spacing: -0.08px;

    color: #242a45;
  }

  & > p {
    font-size: 15px;
    line-height: 1.7;

    color: #242a45;

    opacity: 0.5;
  }
`;

export const List = styled.ul`
  margin-bottom: 48px;
`;

export const FAQBtn = styled.button`
  width: 114px;

  margin-left: auto;
  margin-right: auto;

  padding-top: 10px;
  padding-bottom: 10px;

  font-size: 14px;
  line-height: 2;
  font-weight: 500;
  letter-spacing: 0.25px;

  color: #fff;

  background-color: #5267df;

  border-radius: 6px;

  transition: all 0.3s;

  &:hover,
  &:focus,
  &:active {
    cursor: pointer;

    color: #5267df;

    background-color: #fff;

    border: 1px solid #5267df;

    transition: all 0.3s;
  }
`;
