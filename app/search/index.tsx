import { View, Text, Image, TextInput, StyleSheet } from "react-native";
import React from "react";
import { Feather } from "@expo/vector-icons";

const index = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 24,
        position: "relative",
      }}
    >
      <Image
        source={require("../../assets/images/background.png")}
        style={{
          width: "45%",
          //   height: "26%",
          top: 120,
          position: "absolute",
        }}
      />
      <Text style={styles.title}>Find your car-wash</Text>
      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Enter your password"
          style={styles.input}
          secureTextEntry
        />
        <Feather name="lock" size={20} color="#999" />
      </View>
      <Image
        source={require("../../assets/images/white_bottom.png")}
        style={{
          width: "100%",
          // height: 210,
          bottom: 70,
          position: "absolute",
        }}
      />
      <Image
        source={require("../../assets/images/bottom_lines.png")}
        style={{
          width: "100%",
          // height: 210,
          bottom: 0,
          position: "absolute",
        }}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 24,
  },
  inputContainer: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "70%",
  },
  input: {
    flex: 1,
    marginRight: 8,
  },
});
export default index;
