import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function CategoryScreen() {

  const router = useRouter();

  const { category, products } = useLocalSearchParams();

  // 🔥 SAFE PARSE (important)
  let parsedProducts = [];
  try {
    parsedProducts = products ? JSON.parse(products) : [];
  } catch (err) {
    console.log("Parse Error:", err);
  }

  return (
    <View style={styles.container}>

      <Text style={styles.title}>{category}</Text>

      <FlatList
        data={parsedProducts}
        numColumns={2}
        keyExtractor={(item, index) => item._id || index.toString()} // ✅ FIX
        renderItem={({ item }) => (

          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/ProductDetail",
                params: {
                  product: JSON.stringify(item)
                }
              })
            }
          >

            <Image
              source={{ uri: item.images?.thumbnail }}
              style={styles.image}
            />

            <Text>{item.name}</Text>
            <Text>₹{item.pricing?.sellingPrice}</Text>

          </TouchableOpacity>

        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10
  },

  card: {
    width: "48%",
    margin: "1%",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10
  },

  image: {
    height: 100,
    borderRadius: 5
  }
});