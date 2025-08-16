import * as SC from "./DeskLinksStyled"

import AppLinks from "../AppLinks/AppLinks";

const DeskLinks:React.FC = () => {
    return ( 
        <SC.MainCon>
            <AppLinks location="deskHeader"/>
            <a href="#">login</a>
        </SC.MainCon>
     );
}
 
export default DeskLinks;