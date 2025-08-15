import * as SC from "./FAQStyled";
import { questions } from "../../utils/db";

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

      <ul>
        {questions.map(({ id, question, answer }) => (
          <li key={id}>
            <h5>{question}</h5>
            <p>{answer}</p>
          </li>
        ))}
      </ul>

      <button type="button">More Info</button>
    </SC.FAQCon>
  );
};

export default FAQ;
