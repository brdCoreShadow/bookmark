import styled from "@emotion/styled";

interface IStyledProps {
  isOpen: boolean;
}

export const Item = styled.li`
  padding-top: 18px;
  padding-bottom: 12px;

  text-align: left;

  border-bottom: 1px solid rgba(36, 42, 69, 0.3);

  transition: color 0.3s;

  &:hover,
  &:active,
  &:focus {
    cursor: pointer;



    &  h5{
    color: #fa5959;
    transition: color 0.3s;

    }
  }
`;

export const ContentCon = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;

  margin-bottom: 26px;

  & > h5 {
    font-size: 15px;
    line-height: 2.1;
    font-weight: 400;

    color: #242a45;
  }
`;

export const ItemBtn = styled.button<IStyledProps>`
  background-color: transparent;

  & > img {
    transform: ${({ isOpen }) => (isOpen ? "rotate(180deg)" : "0")};
    stroke: ${({ isOpen }) => (isOpen ? "#ff3333" : "#5267DF")};
  }
`;

export const Answer = styled.p<IStyledProps>`
  display: ${({ isOpen }) => (!isOpen ? "none" : "block")};

  font-size: 15px;
  line-height: 2;
  letter-spacing: 0.14px;

  color: #242a45;

  opacity: 0.5;
`;
