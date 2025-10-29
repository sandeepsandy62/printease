import { View, Text, Pressable, StyleSheet } from "react-native";
import * as DocumentPicker from "expo-document-picker";
import Toast from "react-native-toast-message";

export default function UploadImages() {
  async function handleImportMedia() {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        multiple: true,
        type: "image/*",
      });

      if (res.canceled) {
        Toast.show({
          type: "info",
          text1: "Import canceled",
        });
        return;
      }

      console.log(res.assets);

      Toast.show({
        type: "success",
        text1: "Files Imported Successfully!",
      });
    } catch (err) {
      console.error("Error selecting files:", err);
      Toast.show({
        type: "error",
        text1: "Failed to import files",
      });
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Import Media</Text>

      <Pressable onPress={handleImportMedia} style={styles.button}>
        <Text style={styles.buttonText}>Upload Files</Text>
      </Pressable>

      <Toast />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",   
    alignItems: "center",        
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 22,
    marginBottom: 12,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
