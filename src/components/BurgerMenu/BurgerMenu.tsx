import * as SC from "./BurgerMenuStyled";

import closeIcon from "../../assets/images/icon-close.svg";

import Logo from "../Logo/Logo";
import SocNet from "../SocNet/SocNet";
import AppLinks from "../AppLinks/AppLinks";
import { useEffect } from "react";
import type { IToggle } from "../../utils/types";

const BurgerMenu: React.FC<Partial <IToggle>> = ({isShare, closeShare}) => {
  
    useEffect(() => {
    if (isShare) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isShare]);

  return (
    <SC.MainCon>
      <div>
        <SC.MenuHeaderCon>
          <Logo location="menu" />
          <button onClick={closeShare}>
            <img src={closeIcon} alt="close" />
          </button>
        </SC.MenuHeaderCon>
        <SC.LinksCon>
          <AppLinks />
          <a href="#">Login</a>
        </SC.LinksCon>
      </div>
      <SocNet />
    </SC.MainCon>
  );
};

export default BurgerMenu;
