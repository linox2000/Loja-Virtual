import { signInWithGooglePopup, createUserDocumentFromAuth } from "../../utils/firebase.utils";
import Button from "../../components/button/button.component";

import SignUpForm from "../../components/sign-up-form/sign-up-form.component";
const SignIn = () => {
  const logGoogleUser = async () => {
    const {user} = await signInWithGooglePopup();
    const userDocRef = await createUserDocumentFromAuth(user);
    console.log(userDocRef)
  };
  return (
    <div>
      <h1>Sign in Page Google</h1>
      <Button onClick={logGoogleUser}>Sign in With Google Popup</Button>
      <SignUpForm/>
    </div>
  );
};

export default SignIn;
