import styled from "@emotion/styled";

export const ExtensionsCon = styled.div`
  margin-bottom: 140px;

  text-align: center;
`;

export const ContentCon = styled.div`
  margin-bottom: 40px;

  & > h3 {
    font-size: 24px;
    line-height: 2.2;
    letter-spacing: -0.08px;
    font-weight: 500;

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
  & > li {
    padding-top: 48px;
    padding-bottom: 24px;

    border-radius: 16px;

    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.06),
      inset 0 0 10px rgba(255, 255, 255, 0.2);
  }

  & > li:not(:last-of-type) {
    margin-bottom: 40px;
  }
`;

export const PicThumb = styled.div`
  display: inline-block;

  width: 102px;
  height: 100px;

  margin-bottom: 32px;
  margin-left: auto;
  margin-right: auto;
`;

export const ItemContentCon = styled.div`
  padding-bottom: 32px;

  border-bottom: 1px dotted #495dcf;

  & > h3 {
    margin-bottom: 6px;

    font-size: 20px;
    font-weight: 500;
    letter-spacing: 0.25px;

    color: #242a45;
  }

  & > p {
    font-size: 15px;
    line-height: 1.9;

    color: #242a45;

    opacity: 0.5;
  }
`;

export const ExtensionsBtn = styled.button`
  width: 232px;

  margin-top: 24px;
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
