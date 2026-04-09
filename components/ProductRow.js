import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { useRouter } from "expo-router";

export default function ProductRow({ products }) {
  const router = useRouter();

  // CATEGORY GROUP
  const grouped = products.reduce((acc, item) => {
    const category = item.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  return (
    <View style={styles.container}>

      {Object.keys(grouped).map((category) => {
        const items = grouped[category];

        return (
          <TouchableOpacity
            key={category}
            style={styles.card}
            onPress={() =>
              router.push({
                pathname: "/Category",
                params: {
                  category: category,
                  products: JSON.stringify(items), // ✅ correct
                },
              })
            }
          >

            {/* 🔥 4 IMAGE GRID */}
            <View style={styles.imageGrid}>
              {items.slice(0, 4).map((item, index) => (
                <Image
                  key={item._id || index} // ✅ FIX (kabhi _id missing hota hai)
                  source={{ uri: item.images?.thumbnail }}
                  style={styles.image}
                />
              ))}
            </View>

            {/* CATEGORY NAME */}
            <Text style={styles.title}>{category}</Text>

          </TouchableOpacity>
        );
      })}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginBottom: 15,
    elevation: 3,
  },

  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  image: {
    width: "48%",
    height: 60,
    marginBottom: 5,
    borderRadius: 5,
  },

  title: {
    textAlign: "center",
    fontWeight: "bold",
    marginTop: 5,
  },
});