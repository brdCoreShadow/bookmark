import { useFormik } from "formik";
import * as SC from "./ContactFormStyled";
import { validationEmailSchema } from "../../utils/validation";

const ContactForm: React.FC = () => {
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: validationEmailSchema,
    onSubmit: (values) => {
      console.log("Submitted values:", values);
    },
  });

  return (
    <SC.MainContent>
      <SC.FormStyled action="submit">
        <SC.InputCon
          isError={formik.touched.email && formik.errors.email ? true : false}
        >
          <input
            type="text"
            placeholder="Enter your email address"
            name="email"
            id="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          {formik.touched.email && formik.errors.email && (
            <SC.ErrorCon>
              <p>{formik.errors.email}</p>
            </SC.ErrorCon>
          )}
        </SC.InputCon>
        <SC.SubmitBtn>Contact Us</SC.SubmitBtn>
      </SC.FormStyled>
    </SC.MainContent>
  );
};

export default ContactForm;
