import styled from "@emotion/styled";

export const MainCon = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  & > a {
    padding-top: 12px;
    padding-bottom: 12px;
    padding-left: 32px;
    padding-right: 32px;

    text-transform: uppercase;

    font-size: 13px;
    line-height: 1.3;
    letter-spacing: 1.5px;
    font-weight: 500;

    color: #fff;

    background-color: #fa5959;

    border-radius: 6px;

    box-shadow: 0 20px 25px rgba(0, 0, 0, 0.2), 0 10px 10px rgba(0, 0, 0, 0.15);

    transition: all 0.3s;

    &:hover,
    &:focus,
    &:active {
      cursor: pointer;

      color: #fa5959;

      background-color: #fff;

      border: 1px solid #fa5959;

      transition: all 0.3s;
    }
  }
`;
