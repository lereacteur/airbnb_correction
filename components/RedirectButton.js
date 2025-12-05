import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { router } from "expo-router";

// Colors
import colors from "../assets/colors";

function RedirectButton({ text, screen }) {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      style={styles.btn}
      onPress={() => {
        router.replace(screen);
      }}
    >
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
}

export default RedirectButton;

const styles = StyleSheet.create({
  btn: {
    marginBottom: 20,
  },
  text: {
    color: colors.grey,
  },
});
