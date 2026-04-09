import { View, Text, Image, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function CategoryCard({ item }) {

  const navigation = useNavigation();

  return (
    <TouchableOpacity 
      style={{ margin: 10, alignItems: "center" }}
      onPress={() => navigation.navigate("Category", {
        category: item.name
      })}
    >
      <Image
        source={{ uri: "https://via.placeholder.com/50" }}
        style={{ width: 50, height: 50 }}
      />

      <Text>{item.name}</Text>
    </TouchableOpacity>
  );
}