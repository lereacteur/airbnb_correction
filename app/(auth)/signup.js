import { View, Text, StyleSheet } from "react-native";

import {
  Logo,
  ScreenTitle,
  Input,
  Button,
  RedirectButton,
  Message,
  LargeInput,
} from "../../components";
import { useContext, useState } from "react";
import axios from "axios";
import colors from "../../assets/colors";
import Constants from "expo-constants";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import { AuthContext } from "../../context/AuthContext";

const SignupPage = () => {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [description, setDescription] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);

  const handleSubmit = async () => {
    if (email && username && description && password && confirmPassword) {
      if (password === confirmPassword) {
        if (errorMessage !== null) {
          setErrorMessage(null);
        }

        try {
          const response = await axios.post(
            `https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/sign_up`,
            { email, username, description, password }
          );

          if (response.data.token && response.data.id) {
            login(response.data.id, response.data.token);
          } else {
            setErrorMessage(response.data.message);
          }
        } catch (error) {
          if (
            error.response?.data?.error ===
              "This email already has an account." ||
            error.response?.data?.error ===
              "This username already has an account."
          ) {
            setErrorMessage(error.response?.data?.error);
          } else {
            setErrorMessage("An error occurred");
          }
        }
      } else {
        setErrorMessage("Passwords must be the same");
      }
    } else {
      setErrorMessage("Please fill all fields");
    }
  };

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={styles.mainView}
      style={styles.scrollView}
    >
      <Logo size="large" />
      <ScreenTitle title="Signup" />
      <Input placeholder="patrick" state={username} setState={setUsername} />
      <Input placeholder="email@gmail.com" state={email} setState={setEmail} />
      <LargeInput
        state={description}
        setState={setDescription}
        placeholder={"Describe yourself..."}
      />
      <Input
        placeholder="password"
        state={password}
        setState={setPassword}
        secure={true}
      />
      <Input
        placeholder="confirm password"
        state={confirmPassword}
        setState={setConfirmPassword}
        secure={true}
      />
      <View style={styles.view}>
        <Message message={errorMessage} color="error" />
        <Button text={"Sign In"} func={handleSubmit} />
        <RedirectButton
          text={"already have an account ? Login here !"}
          screen={"/"}
        />
      </View>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    backgroundColor: colors.bgColor,
    flex: 1,
    paddingTop: Constants.statusBarHeight,
  },
  mainView: {
    backgroundColor: colors.bgColor,
    alignItems: "center",
    justifyContent: "center",
  },
  keyboard: {
    color: colors.bgColor,
  },
  view: {
    marginVertical: 30,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default SignupPage;
