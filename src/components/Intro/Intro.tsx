import * as SC from "./IntroStyled";

import heroPic from "../../assets/images/illustration-hero.svg";

const Intro: React.FC = () => {
  return (
    <SC.IntroCon>
      <SC.PicThumb>
        <img src={heroPic} alt="hero" />
      </SC.PicThumb>
      <SC.ContentCon>
        <h3>A Simple Bookmark Manager</h3>
        <p>A clean and simple interface to organize your favourite websites. Open a new browser tab and see your sites load instantly. Try it for free.</p>
        <SC.BtnCon>
            <button>Get it on Chrome</button>
            <button>Get it on Firefox</button>
        </SC.BtnCon>
      </SC.ContentCon>
    </SC.IntroCon>
  );
};

export default Intro;
