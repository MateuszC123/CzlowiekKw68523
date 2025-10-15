import { useRouter } from "expo-router";
import { Text, Image, TouchableOpacity, View } from "react-native";
import { useFonts } from "expo-font";
export default function Index() {
  const router = useRouter();
  const [fontsLoaded] = useFonts({
    Sniglet: require("../assets/fonts/Sniglet-Regular.ttf"),
  });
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
        source={require("../assets/images/s_lines.png")}
        style={{
          width: 170,
          height: 210,
          top: 0,
          position: "absolute",
          left: 0,
        }}
      />
      <Image
        source={require("../assets/images/white_audo.png")}
        style={{
          position: "absolute",
          top: "10%",
          right: "0%",
          width: "20%",
          height: "30%",
        }}
      />
      <Text
        style={{
          fontSize: 24,
          fontWeight: "600",
          fontFamily: "Sniglet",
          marginBottom: 8,
        }}
      >
        Follow queue
      </Text>

      <Text
        style={{
          fontSize: 32,
          fontWeight: "800",

          marginBottom: 12,
        }}
      >
        WcarQueue
      </Text>

      <Text
        style={{
          textAlign: "center",
          marginBottom: 24,
          fontFamily: "Sniglet",
          lineHeight: 20,
          maxWidth: "230px",
        }}
      >
        We have made it easy for you to look after your car wash. Sounds like a
        dream, but it’s real!
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/login")}
        style={{
          backgroundColor: "#fff",
          paddingVertical: 12,
          paddingHorizontal: 32,
          borderRadius: 8,
          boxShadow: "0px 13px 14px rgba(0%, 0%, 0%, 25%)",
        }}
      >
        <Text
          style={{ color: "#000", fontFamily: "Sniglet", fontWeight: "600" }}
        >
          Get Started
        </Text>
      </TouchableOpacity>
      <Image
        source={require("../assets/images/f_lines.png")}
        style={{
          width: 170,
          height: 210,
          bottom: 0,
          position: "absolute",
          right: 0,
        }}
      />
      <Image
        source={require("../assets/images/black_audi.png")}
        style={{
          position: "absolute",
          bottom: "10%",
          left: "0%",
          width: "20%",
          height: "30%",
        }}
      />
    </View>
  );
}
