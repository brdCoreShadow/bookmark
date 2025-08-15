import * as SC from "./LogoStyled"

import logoIcon from "../../assets/images/bookmarkIcon.png"
import type { ILogo } from "../../utils/types";

const Logo:React.FC<ILogo> = ({location}) => {
    return ( 
        <SC.LogoCon location={location}>
            <img src={logoIcon} alt="logo" />
            <p>bookmark</p>
        </SC.LogoCon>
     );
}
 
export default Logo;