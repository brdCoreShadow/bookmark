import * as SC from "./BurgerBtnStyled"

import burgerIcon from "../../assets/images/icon-hamburger.svg"

const BurgerBtn:React.FC = () => {
    return ( 
        <SC.BurgerBtnStyled>
            <img src={burgerIcon} alt="burger" />
        </SC.BurgerBtnStyled>
     );
}
 
export default BurgerBtn;