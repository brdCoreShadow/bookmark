import * as SC from "./AppStyled";
import Bookmark from "./components/Bookmark/Bookmark";
import BurgerBtn from "./components/BurgerBtn/BurgerBtn";
import BurgerMenu from "./components/BurgerMenu/BurgerMenu";
import ContactUs from "./components/ContactUs/ContactUs";
import DeskLinks from "./components/DeskLinks/DeskLinks";
import Extensions from "./components/Extensions/Extensions";
import FAQ from "./components/FAQ/FAQ";
import Features from "./components/Features/Features";
import FooterLinks from "./components/FooterLinks/FooterLinks";
import Intro from "./components/Intro/Intro";
import Logo from "./components/Logo/Logo";
import BurgerPortal from "./components/Portal/Portal";
import { useScreenSize } from "./hooks/useScreenSize";
import { useToggle } from "./hooks/useToggle";
import Footer from "./layouts/Footer/Footer";
import Header from "./layouts/Header/Header";
import SharedLayout from "./layouts/SharedLayout/SharedLayout";

const App: React.FC = () => {
  const { isShare, openShare, closeShare } = useToggle();
  const { isDesktop } = useScreenSize();

  return (
    <SC.AppCon>
      {isShare && (
        <BurgerPortal>
          <BurgerMenu isShare={isShare} closeShare={closeShare} />
        </BurgerPortal>
      )}

      <Header>
        <Logo location="header" />
        {isDesktop ? <DeskLinks /> : <BurgerBtn openShare={openShare} />}
      </Header>
      <SharedLayout>
        <Intro />
        <Features />
        <Bookmark />
        <Extensions />
        <FAQ />
      </SharedLayout>
      <Footer>
        <ContactUs />
        <FooterLinks />
      </Footer>
    </SC.AppCon>
  );
};

export default App;
