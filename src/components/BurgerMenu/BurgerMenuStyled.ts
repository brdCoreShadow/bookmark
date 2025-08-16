import styled from "@emotion/styled";

export const MainCon = styled.div`
position: fixed;

top: 0;
left: 0;

  width: 100%;
  height: 100vh;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  padding-top: 40px;
  padding-bottom: 48px;
  padding-left: 32px;
  padding-right: 32px;

  background-color: #242a45;

  opacity: 0.98;
`;

export const MenuHeaderCon = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 40px;

  & > button {
    background-color: transparent;
  }
`;

export const LinksCon = styled.div`
  text-align: center;

  & > a {
    display: inline-block;

    width: 100%;

    margin-top: 24px;

    padding-top: 16px;
    padding-bottom: 16px;

    text-transform: uppercase;

    font-size: 20px;
    line-height: 0.9;
    letter-spacing: 2.31px;
    font-weight: 500;

    color: #fff;

    border: 1px solid #fff;

    border-radius: 6px;
  }
`;
