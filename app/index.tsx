import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 20 }}>
        Welcome to PrintEase
      </Text>

      <Pressable
        onPress={() => router.push("/upload/UploadImages")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Upload Images</Text>
      </Pressable>

      <Pressable
        onPress={() => router.push("/templates/TemplateGenerator")}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Template Generator</Text>
      </Pressable>
    </View>
  );
}

const styles = {
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginVertical: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
};
