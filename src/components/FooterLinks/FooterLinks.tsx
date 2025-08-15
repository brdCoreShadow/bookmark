import AppLinks from "../AppLinks/AppLinks";
import Logo from "../Logo/Logo";
import SocNet from "../SocNet/SocNet";
import * as SC from "./FooterLinksStyled";

const FooterLinks: React.FC = () => {
  return (
    <SC.MainCon>
      <SC.LinksCon>
        <Logo location="footer" />
        <AppLinks/>
      </SC.LinksCon>
      <SocNet/>
    </SC.MainCon>
  );
};

export default FooterLinks;
