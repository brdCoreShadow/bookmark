import * as SC from "./FAQStyled";
import { questions } from "../../utils/db";
import FAQItem from "../FAQItem/FAQItem";

const FAQ: React.FC = () => {
  return (
    <SC.FAQCon>
      <SC.ContentCon>
        <h3>Frequently Asked Questions</h3>
        <p>
          Here are some of our FAQs. If you have any other questions you’d like
          answered please feel free to email us.
        </p>
      </SC.ContentCon>
      <SC.List>
        {questions.map(({ id, question, answer }) => (
          <FAQItem key={id} id={id} question={question} answer={answer}/>
        ))}
      </SC.List>

      <SC.FAQBtn type="button">More Info</SC.FAQBtn>
    </SC.FAQCon>
  );
};

export default FAQ;
