import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  CheckBox,
  Image,
} from "react-native";
import { Ionicons, MaterialIcons, Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
const index = () => {
  const [isChecked, setIsChecked] = useState(false);
  const router = useRouter();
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
        source={require("../../assets/images/bottom_audi.png")}
        style={{
          width: "100%",
          // height: 210,
          top: 0,
          position: "absolute",
        }}
      />
      <View style={styles.container}>
        <Text style={styles.title}>Register</Text>

        {/* Name */}
        <Text style={styles.label}>Name</Text>
        <View style={styles.inputContainer}>
          <TextInput placeholder="Enter name here" style={styles.input} />
          <Ionicons name="person-outline" size={20} color="#999" />
        </View>

        {/* Email */}
        <Text style={styles.label}>Email</Text>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Enter your Email"
            style={styles.input}
            keyboardType="email-address"
          />
          <MaterialIcons name="email" size={20} color="#999" />
        </View>

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <TextInput
            placeholder="Enter your password"
            style={styles.input}
            secureTextEntry
          />
          <Feather name="lock" size={20} color="#999" />
        </View>

        {/* Checkbox + Terms */}
        <View style={styles.checkboxContainer}>
          <CheckBox value={isChecked} onValueChange={setIsChecked} />
          <Text style={styles.termsText}>
            I agree to all the <Text style={styles.bold}>Terms</Text>,{" "}
            <Text style={styles.bold}>Privacy Policy</Text> and{" "}
            <Text style={styles.bold}>Fees</Text>.
          </Text>
        </View>

        {/* Register Button */}
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        {/* Already have account */}
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.footer}>
            Already have an Account?{" "}
            <Text style={styles.loginText}>Log in.</Text>
          </Text>
        </TouchableOpacity>
      </View>
      <Image
        source={require("../../assets/images/top_lines.png")}
        style={{
          position: "absolute",
          bottom: "0%",
          width: "100%",
          height: "27%",
        }}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 85,

    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    marginBottom: 24,
  },
  label: {
    fontWeight: "500",
    marginTop: 12,
    marginBottom: 4,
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
  },
  input: {
    flex: 1,
    marginRight: 8,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
  },
  termsText: {
    flex: 1,
    fontSize: 13,
    marginLeft: 8,
    color: "#444",
  },
  bold: {
    fontWeight: "600",
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 24,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  footer: {
    textAlign: "center",
    color: "#888",
  },
  loginText: {
    fontWeight: "600",
    color: "#000",
  },
});
export default index;
