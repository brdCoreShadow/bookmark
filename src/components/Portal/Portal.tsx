import ReactDOM from "react-dom";
import type { IChildProps } from "../../utils/types";

const BurgerPortal:React.FC<IChildProps> = ({children}) => {
    const portalRoot = document.getElementById("burger-portal");
    if (!portalRoot) return null;

    return ReactDOM.createPortal(children, portalRoot)
}
 
export default BurgerPortal;