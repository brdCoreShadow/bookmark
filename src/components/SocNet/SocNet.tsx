import * as SC from "./SocNetStyled"

import fbIcon from "../../assets/images/icon-facebook.svg"
import twitterIcon from "../../assets/images/icon-twitter.svg"

const SocNet:React.FC = () => {
  return (
    <SC.List>
      <li>
        <img src={fbIcon} alt="facebook" />
      </li>
      <li>
        <img src={twitterIcon} alt="twitter" />
      </li>
    </SC.List>
  );
};

export default SocNet;
