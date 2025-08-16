import type { IChildProps } from "../../utils/types";

const Footer:React.FC<IChildProps> = ({children}) => {
    return ( 
        <footer>{children}</footer>
     );
}
 
export default Footer;