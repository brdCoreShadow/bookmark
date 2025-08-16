import styled from "@emotion/styled";

export const MainCon = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  padding-top: 40px;
  padding-bottom: 42px;

  background-color: #242a45;

  @media (min-width: 1280px){
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;

    padding-top: 32px;
    padding-bottom: 32px;
    padding-left: 165px;
    padding-right: 165px;
  }
`;

export const LinksCon = styled.div`
  margin-bottom: 48px;

  text-align: center;

  @media (min-width: 1280px) {
    display: flex;
    flex-direction: row;
    align-items: center;

    margin-bottom: 0;
  }

  & > div:first-of-type {
    margin-bottom: 38px;

    @media (min-width: 1280px) {
      margin-bottom: 0;
    }
  }
`;
