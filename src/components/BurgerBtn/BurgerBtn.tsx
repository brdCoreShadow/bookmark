import * as SC from "./BurgerBtnStyled"

import burgerIcon from "../../assets/images/icon-hamburger.svg"
import type { IToggle } from "../../utils/types";

const BurgerBtn:React.FC<Partial <IToggle>> = ({openShare}) => {
    return ( 
        <SC.BurgerBtnStyled onClick={openShare}>
            <img src={burgerIcon} alt="burger" />
        </SC.BurgerBtnStyled>
     );
}
 
export default BurgerBtn;