import * as SC from "./AppStyled";
import Bookmark from "./components/Bookmark/Bookmark";
import BurgerBtn from "./components/BurgerBtn/BurgerBtn";
import ContactUs from "./components/ContactUs/ContactUs";
import Extensions from "./components/Extensions/Extensions";
import FAQ from "./components/FAQ/FAQ";
import Features from "./components/Features/Features";
import FooterLinks from "./components/FooterLinks/FooterLinks";
import Intro from "./components/Intro/Intro";
import Logo from "./components/Logo/Logo";
import Footer from "./layouts/Footer/Footer";
import Header from "./layouts/Header/Header";
import SharedLayout from "./layouts/SharedLayout/SharedLayout";

const App: React.FC = () => {
  return (
    <SC.AppCon>
      <Header>
        <Logo location="header"/>
        <BurgerBtn/>
      </Header>
      <SharedLayout>
        <Intro/>
        <Features/>
        <Bookmark/>
        <Extensions/>
        <FAQ/>
      </SharedLayout>
      <Footer>
        <ContactUs/>
        <FooterLinks/>
      </Footer>
    </SC.AppCon>
  );
};

export default App;
