import styled from "@emotion/styled";

export const List = styled.ul``;

export const Item = styled.li`
  &:not(:last-of-type) {
    margin-bottom: 32px;
  }

  & > a {
    text-transform: uppercase;

    font-size: 15px;
    line-height: 1.1;
    letter-spacing: 1.73px;

    color: #fff;

    transition: color 0.3s;

    &:hover,
    &:focus,
    &:active {
      cursor: pointer;

      color: #fa5959;

      transition: color 0.3s;
    }
  }
`;
