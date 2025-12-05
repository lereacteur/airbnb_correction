import { StyleSheet, TextInput } from "react-native";

// Colors
import colors from "../assets/colors";

function Input({
  state,
  setState,
  keyboardType,
  secure,
  placeholder,
  setDisplayMessage,
  setIsInfosModified,
}) {
  return (
    <TextInput
      style={styles.textInput}
      keyboardType={keyboardType ? keyboardType : "default"}
      secureTextEntry={secure ? true : false}
      placeholder={placeholder}
      autoCapitalize="none"
      textContentType="none"
      value={state}
      onChangeText={(text) => {
        setState(text);

        if (setDisplayMessage) {
          setDisplayMessage(false);
        }

        if (setIsInfosModified) {
          setIsInfosModified(true);
        }
      }}
    />
  );
}

export default Input;

const styles = StyleSheet.create({
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  textInput: {
    height: 40,
    borderBottomColor: colors.lightPink,
    borderBottomWidth: 2,
    width: "80%",
    marginBottom: 30,
    fontSize: 16,
  },
});
