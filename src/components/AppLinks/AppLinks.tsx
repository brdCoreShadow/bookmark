import type { ILocation } from "../../utils/types";
import * as SC from "./AppLinksStyled"

const AppLinks:React.FC<ILocation> = ({location}) => {
  return (
    <SC.List location={location}>
      <SC.Item location={location}>
        <a href="#">features</a>
      </SC.Item>
      <SC.Item location={location}>
        <a href="#">pricing</a>
      </SC.Item>
      <SC.Item location={location}>
        {" "}
        <a href="#">contact</a>
      </SC.Item>
    </SC.List>
  );
};

export default AppLinks;
