import styled from "@emotion/styled";

interface IPropsStyled {
  isError: boolean;
}

export const MainContent = styled.div``;

export const FormStyled = styled.form`
width: 423px;

display: flex;
flex-direction: row;
align-items: center;
justify-content: center;

margin-left: auto;
margin-right: auto;
`

export const InputCon = styled.div<IPropsStyled>`
  position: relative;

  margin-bottom: 38px;

  border-radius: 6px;

  border: ${({ isError }) => (isError ? "1px solid #FA5959" : "none")};

  overflow: ${({ isError }) => (!isError ? "hidden" : "none")};

  @media (min-width: 1280px){
    width: 300px;

    margin-bottom: 0;
    margin-right: 16px;
  }

  & > input {
    width: 100%;

    padding-top: 10px;
    padding-bottom: 10px;
    padding-left: 20px;

    font-size: 14px;
    line-height: 2;
    letter-spacing: 0.25px;

    color: #242a45;

    border: ${({ isError }) => (isError ? "1px solid #FA5959" : "none")};

    border-top-right-radius: 6px;
    border-top-left-radius: 6px;
  }

  &::after {
    display: ${({ isError }) => (isError ? "inline-block" : "none")};

    width: 20px;
    height: 20px;
    content: "";

    position: absolute;

    top: 0;
    right: 0;

    transform: translate(-16px, 14px);

    background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20'><g fill='none' fill-rule='evenodd'><circle cx='10' cy='10' r='10' fill='%23FA5959'/><g fill='%23FFF' transform='translate(9 5)'><rect width='2' height='7' rx='1'/><rect width='2' height='2' y='8' rx='1'/></g></g></svg>");
    background-repeat: no-repeat;
    background-size: contain;
  }
`;

export const ErrorCon = styled.div`
  width: 100%;

  position: absolute;

  bottom: 0;
  left: 0;

  transform: translate(0, 100%);

  padding-top: 4px;
  padding-bottom: 6px;
  padding-left: 12px;

  text-align: left;

  font-size: 10px;
  font-weight: 500;
  font-style: italic;
  letter-spacing: 0.25px;

  color: #fff;

  background-color: #fa5959;

  border-bottom-right-radius: 6px;
  border-bottom-left-radius: 6px;
`;

export const SubmitBtn = styled.button`
  width: 100%;

  padding-top: 10px;
  padding-bottom: 10px;

  margin-left: auto;
  margin-right: auto;

  font-size: 14px;
  line-height: 2;
  font-weight: 500;
  letter-spacing: 0.25px;

  color: #fff;

  background-color: #fa5959;

  border-radius: 6px;

  @media (min-width: 1280px){
    width: 126px;
  }

  &:hover,
  &:focus,
  &:active {
    cursor: pointer;

    color: #fff;

    background-color: #fff;

    border: 1px solid #fa5959;
  }
`;
