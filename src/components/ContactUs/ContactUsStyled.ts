import styled from "@emotion/styled";

export const MainCon = styled.div`
  padding-top: 60px;
  padding-bottom: 38px;
  padding-left: 32px;
  padding-right: 32px;

  text-align: center;

  color: #fff;

  background-color: #5267df;

  @media (min-width: 1280px){
    padding-top: 58px;
    padding-bottom: 52px;
    padding-left: 0;
    padding-right: 0;
  }
`;

export const ContentCon = styled.div`
  margin-bottom: 32px;

  @media (min-width: 1280px) {
    width: 423px;
    margin-left: auto;
    margin-right: auto;

    margin-bottom: 36px;
  }

  & > h3 {
    font-size: 12px;
    line-height: 3.3;
    letter-spacing: 4.62px;
    font-weight: 500;

    @media (min-width: 1280px){
        margin-bottom: 24px;

        font-size: 13px;
        line-height: 3.07;
    }
  }

  & > h5 {
    font-size: 24px;
    line-height: 1.2;
    font-weight: 500;
    letter-spacing: -0.08px;

    @media (min-width: 1280px){
        font-size: 32px;
        line-height: 1.25;
        letter-spacing: -0.1px;
    }
  }
`;
