import * as SC from "./HeaderStyled"
import type { IChildProps } from "../../utils/types";

const Header:React.FC<IChildProps> = ({ children }) => {
  return <SC.HeaderCon>{children}</SC.HeaderCon>;
};

export default Header;
