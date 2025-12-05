import { View, Text, StyleSheet } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

import {
  Logo,
  ScreenTitle,
  Input,
  Button,
  RedirectButton,
  Message,
} from "../../components";

import Constants from "expo-constants";
import colors from "../../assets/colors";
import { useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";

const LoginPage = () => {
  const [email, setEmail] = useState("lucasz@mail.com");
  const [password, setPassword] = useState("azerty");
  const [errorMessage, setErrorMessage] = useState(null);

  const { login } = useContext(AuthContext);

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        "https://lereacteur-bootcamp-api.herokuapp.com/api/airbnb/user/log_in",
        { email, password }
      );

      if (response.data.id && response.data.token) {
        login(response.data.id, response.data.token);
      } else {
        setErrorMessage(response.data.message);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        setErrorMessage("Incorrect credentials");
      } else {
        setErrorMessage("An error occurred");
      }
    }
  };

  return (
    <KeyboardAwareScrollView contentContainerStyle={styles.container}>
      <View style={styles.view}>
        <Logo size="large" />
        <ScreenTitle title="Login" />
      </View>
      <View style={styles.view}>
        <Input placeholder="john@doe.com" state={email} setState={setEmail} />
        <Input
          placeholder="password"
          state={password}
          setState={setPassword}
          secure={true}
        />
      </View>
      <View style={styles.view}>
        <Message message={errorMessage} color="error" />
        <Button text={"Login !"} func={handleSubmit} />
        <RedirectButton
          text={"You don't have an account ? Create one here !"}
          screen={"/signup"}
        />
      </View>
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    flex: 1,
    backgroundColor: colors.bgColor,
    alignItems: "center",
    justifyContent: "space-around",
    height: "100%",
  },
  view: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default LoginPage;
