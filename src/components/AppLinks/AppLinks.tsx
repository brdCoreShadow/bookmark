import * as SC from "./AppLinksStyled"

const AppLinks:React.FC = () => {
  return (
    <SC.List>
      <SC.Item>
        <a href="#">features</a>
      </SC.Item>
      <SC.Item>
        <a href="#">pricing</a>
      </SC.Item>
      <SC.Item>
        {" "}
        <a href="#">contact</a>
      </SC.Item>
    </SC.List>
  );
};

export default AppLinks;
