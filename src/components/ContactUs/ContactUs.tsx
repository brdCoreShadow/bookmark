import ContactForm from "../ContactForm/ContactForm";
import * as SC from "./ContactUsStyled"

const ContactUs:React.FC = () => {
  return (
    <SC.MainCon>
      <SC.ContentCon>
        <h3>35,000+ ALREADY JOINED</h3>
        <h5>Stay up-to-date with what we’re doing</h5>
      </SC.ContentCon>
      <ContactForm/>
    </SC.MainCon>
  );
};

export default ContactUs;
