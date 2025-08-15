import * as SC from "./ExtensionsStyled";

import googlePic from "../../assets/images/logo-chrome.svg";
import firefoxPic from "../../assets/images/logo-firefox.svg";
import operaPic from "../../assets/images/logo-opera.svg";

const Extensions: React.FC = () => {
  return (
    <SC.ExtensionsCon>
      <SC.ContentCon>
        <h3>Download the extension</h3>
        <p>
          We’ve got more browsers in the pipeline. Please do let us know if
          you’ve got a favourite you’d like us to prioritize.
        </p>
      </SC.ContentCon>
      <SC.List>
        <li>
          <SC.PicThumb>
            <img src={googlePic} alt="google" />
          </SC.PicThumb>
          <SC.ItemContentCon>
            <h3>Add to Chrome</h3>
            <p>Minimum version 62</p>
          </SC.ItemContentCon>
          <SC.ExtensionsBtn type="button">Add & Install Extension</SC.ExtensionsBtn>
        </li>
        <li>
          <SC.PicThumb>
            <img src={firefoxPic} alt="firefox" />
          </SC.PicThumb>
          <SC.ItemContentCon>
            <h3>Add to Firefox</h3>
            <p>Minimum version 55</p>
          </SC.ItemContentCon>
          <SC.ExtensionsBtn type="button">Add & Install Extension</SC.ExtensionsBtn>
        </li>
        <li>
          <SC.PicThumb>
            <img src={operaPic} alt="opera" />
          </SC.PicThumb>
          <SC.ItemContentCon>
            <h3>Add to Opera</h3>
            <p>Minimum version 46</p>
          </SC.ItemContentCon>
          <SC.ExtensionsBtn type="button">Add & Install Extension</SC.ExtensionsBtn>
        </li>
      </SC.List>
    </SC.ExtensionsCon>
  );
};

export default Extensions;
