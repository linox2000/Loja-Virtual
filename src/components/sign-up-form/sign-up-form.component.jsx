import { useState,useContext } from "react";
import { UserContext } from "../../context/user-context.component";

import {
  createAuthUserWithEmainAndPassword,
  createUserDocumentFromAuth,
} from "../../utils/firebase.utils";

import FormInput from "../form-input/form-input.component";
import './sign-up-form.styles.scss';
import Button from "../button/button.component";

const defaultFormFild = {
  displayName: "",
  email: "",
  password: "",
  confirmPasswprd: "",
};

const SignUpForm = () => {
    const {setCurrentUser}=useContext(UserContext)

  const [formField, setFormField] = useState(defaultFormFild);
  const { displayName, email, password, confirmPasswprd } = formField;


  const resetFormField = () => {
    setFormField(defaultFormFild);
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormField({ ...formField, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (password !== confirmPasswprd) {
      alert("Password do not match");
      return;
    }
    try {
      const { user } = await createAuthUserWithEmainAndPassword(
        email,
        password,
      );
      await createUserDocumentFromAuth(user, { displayName });
      console.log(user);
      resetFormField();
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        alert("cannot create user,email already in use");
      } else {
        console.log("user creation encountered an error", err);
      }
    }
  };
  return (
    <div className="sign-up-container">
      <h2>Don't have an account</h2>
      <span className="">Sign up with your email and password</span>
      <form onSubmit={handleSubmit}>
        <FormInput
          label="Display Name"
          type="text"
          required
          onChange={handleChange}
          name="displayName"
          value={displayName}
        />
        <FormInput
          type="email"
          required
          onChange={handleChange}
          name="email"
          value={email}
          label="email"
        />

        <FormInput
          type="password"
          required
          onChange={handleChange}
          name="password"
          value={password}
          label="Password"
        />

        <FormInput
          type="password"
          required
          onChange={handleChange}
          name="confirmPasswprd"
          value={confirmPasswprd}
          label="Confirm Password"
        />

        <Button  type="submit">Sign up</Button>
      </form>
    </div>
  );
};

export default SignUpForm;
