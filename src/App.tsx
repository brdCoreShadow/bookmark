import * as SC from "./AppStyled";
import BurgerBtn from "./components/BurgerBtn/BurgerBtn";
import Intro from "./components/Intro/Intro";
import Logo from "./components/Logo/Logo";
import Header from "./layouts/Header/Header";
import SharedLayout from "./layouts/SharedLayout/SharedLayout";

const App: React.FC = () => {
  return (
    <SC.AppCon>
      <Header>
        <Logo/>
        <BurgerBtn/>
      </Header>
      <SharedLayout>
        <Intro/>
      </SharedLayout>
    </SC.AppCon>
  );
};

export default App;
