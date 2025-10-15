import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { FontAwesome, Entypo } from "@expo/vector-icons";

const carWashes = [
  {
    id: "1",
    name: "Haji Rahmat Habsin Station",
    location: "Tampan, Pekanbaru",
    rating: 5,
    image: require("../../assets/images/carwash1.png"),
  },
  {
    id: "2",
    name: "Haji Rahmat Habsin Station",
    location: "Tampan, Pekanbaru",
    rating: 3,
    image: require("../../assets/images/carwash2.png"),
  },
  {
    id: "3",
    name: "Haji Rahmat Habsin Station",
    location: "Tampan, Pekanbaru",
    rating: 4,
    image: require("../../assets/images/carwash3.png"),
  },
  {
    id: "4",
    name: "Haji Rahmat Habsin Station",
    location: "Tampan, Pekanbaru",
    rating: 5,
    image: require("../../assets/images/carwash1.png"),
  },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Text style={styles.welcome}>
          Welcome to <Text style={styles.brand}>WcarQueue</Text>
        </Text>

        {/* Banner */}
        <View style={styles.banner}>
          <View>
            <Text style={styles.bannerTitle}>Special Offer !!!</Text>
            <Text style={styles.bannerDiscount}>50% OFF</Text>
            <Text style={styles.bannerText}>On First Service</Text>
          </View>
          <Image
            source={require("../../assets/images/promo_banner.png")}
            style={{ width: 100, height: 100 }}
            resizeMode="contain"
          />
        </View>

        {/* Recommendations */}
        <Text style={styles.sectionTitle}>Recommend Station</Text>
        {carWashes.map((item) => (
          <View key={item.id} style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {item.name}
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginVertical: 4,
                }}
              >
                <Entypo name="location-pin" size={16} color="gray" />
                <Text style={{ color: "#555", fontSize: 13 }}>
                  {item.location}
                </Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                {[...Array(5)].map((_, index) => (
                  <FontAwesome
                    key={index}
                    name={index < item.rating ? "star" : "star-o"}
                    size={14}
                    color="#FFD700"
                  />
                ))}
                <Text style={{ marginLeft: 6, fontSize: 12 }}>
                  ({item.rating.toFixed(1)})
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity>
          <Entypo name="home" size={24} color="black" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Entypo name="magnifying-glass" size={24} color="gray" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Entypo name="bell" size={24} color="gray" />
        </TouchableOpacity>
        <TouchableOpacity>
          <Entypo name="menu" size={24} color="gray" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingTop: 48,
  },
  welcome: {
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 12,
  },
  brand: {
    fontWeight: "bold",
    fontStyle: "italic",
  },
  banner: {
    backgroundColor: "#e6ecf4",
    padding: 16,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  bannerTitle: {
    fontWeight: "bold",
    color: "#333",
  },
  bannerDiscount: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000",
  },
  bannerText: {
    fontSize: 12,
    color: "#444",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#f2f3f4",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  cardImage: {
    width: 64,
    height: 64,
    borderRadius: 8,
    marginRight: 12,
  },
  cardContent: {
    flex: 1,
    justifyContent: "center",
  },
  cardTitle: {
    fontWeight: "600",
    fontSize: 14,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
  },
});
