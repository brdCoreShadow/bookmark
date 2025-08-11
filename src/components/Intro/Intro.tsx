import * as SC from "./IntroStyled"

import heroPic from "../../assets/images/illustration-hero.svg"

const Intro:React.FC = () => {
    return ( 
        <SC.IntroCon>
            <div>
                <img src={heroPic} alt="hero" />
            </div>
            <div>

            </div>
        </SC.IntroCon>
     );
}
 
export default Intro;