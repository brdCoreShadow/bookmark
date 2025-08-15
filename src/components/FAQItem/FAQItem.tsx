import * as SC from "./FAQItemStyled";

import type { IQuestionItem } from "../../utils/types";
import { useState } from "react";

import arrowIcon from "../../assets/images/icon-arrow.svg";

const FAQItem: React.FC<IQuestionItem> = ({ id, question, answer }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

const handleAnswer = () => {
    setIsOpen(!isOpen)
}



  return (
    <SC.Item key={id}>
      <SC.ContentCon>
        <h5>{question}</h5>
        <SC.ItemBtn type="button" onClick={handleAnswer} isOpen={isOpen}>
          <img src={arrowIcon} alt="arrow" />
        </SC.ItemBtn>
      </SC.ContentCon>
      <SC.Answer isOpen={isOpen}>{answer}</SC.Answer>
    </SC.Item>
  );
};

export default FAQItem;
