import { View, Text } from "react-native";

export default function TemplateGenerator() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 22 }}>Template Generator</Text>
      <Text style={{ marginTop: 8, color: "#666" }}>
        Coming soon...
      </Text>
    </View>
  );
}
