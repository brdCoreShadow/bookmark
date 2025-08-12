import { useState } from "react";
import * as SC from "./FeaturesStyled";
const Features: React.FC = () => {
  const [checked, setChecked] = useState("simple");

  const handleChecked = (check: string) => {
    setChecked(check);
  };

  return (
    <SC.FeaturesCon>
      <SC.ContentCon>
        <h3>Features</h3>
        <p>
          Our aim is to make it quick and easy for you to access your favourite
          websites. Your bookmarks sync between your devices so you can access
          them on the go.
        </p>
      </SC.ContentCon>
      <ul>
        <SC.Item   isChecked={checked === "simple" ? true : false}>
          <button
            type="button"
            onClick={() => handleChecked("simple")}
          
          >
            Simple Bookmarking
          </button>
        </SC.Item>
        <SC.Item  isChecked={checked === "speedy" ? true : false}>
          <button
            type="button"
            onClick={() => handleChecked("speedy")}
           
          >
            Speedy Searching
          </button>
        </SC.Item>
        <SC.Item isChecked={checked === "sharing" ? true : false}>
          <button
            type="button"
            onClick={() => handleChecked("sharing")}
            
          >
            Easy Sharing
          </button>
        </SC.Item>
      </ul>
    </SC.FeaturesCon>
  );
};

export default Features;
