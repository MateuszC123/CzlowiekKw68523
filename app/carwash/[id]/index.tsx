import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  Image,
} from "react-native";

const inventoryItems = [
  "#PressureWasher",
  "#VacuumCleaner",
  "#HoseReel",
  "#Claybar",
  "#WheelCcleaner",
  "#VacuumCleaner",
  "#WheelCcleaner",
  "#PressureWasher",
  "#PressureWasher",
];

const cameraImages = [
  require("../../../assets/images/f1.png"),
  require("../../../assets/images/s2.png"),
  require("../../../assets/images/t3.png"),
  require("../../../assets/images/f4.png"),
];

const index = () => {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        paddingHorizontal: 24,
        position: "relative",
      }}
    >
      <Text
        style={{
          alignItems: "center",
          fontSize: "36px",
          fontWeight: 700,
          textAlign: "center",
        }}
      >
        Car-washHaji Rahmat Habsin S...
      </Text>
      <Text style={styles.label}>Car in queue</Text>
      <TextInput value="10" editable={false} style={styles.input} />

      <Text style={styles.label}>Around time</Text>
      <TextInput value="1:30h" editable={false} style={styles.input} />

      <Text style={styles.label}>Inventory in car-wash</Text>
      <View style={styles.tagContainer}>
        {inventoryItems.map((item, index) => (
          <Text key={index} style={styles.tag}>
            {item}
          </Text>
        ))}
      </View>

      <Text style={styles.label}>Camers</Text>
      <View style={styles.imageGrid}>
        {cameraImages.map((image, index) => (
          <Image
            key={index}
            source={image}
            style={[
              styles.image,
              index === 0 && styles.videoImage, // для зображення з кнопкою play
            ]}
          />
        ))}
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontWeight: "600",
    fontSize: 16,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 10,
    marginBottom: 16,
    width: 120,
  },
  tagContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 24,
  },
  tag: {
    backgroundColor: "#eee",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    fontSize: 13,
    marginRight: 8,
    marginBottom: 8,
  },
  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
  },
  image: {
    width: "48%",
    height: 100,
    borderRadius: 12,
  },
  videoImage: {
    position: "relative",
  },
});
export default index;
