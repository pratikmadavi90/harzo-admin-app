import { View, Text, StyleSheet, ScrollView } from "react-native";

const categories = [
  "All",
  "Fruits",
  "Vegetables",
  "Dairy",
  "Staples",
  "Snacks",
  "Beverages",
  "Cleaning",
];

export default function CategoryList() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {categories.map((item, index) => (
        <View key={index} style={styles.box}>
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 15,
  },

  box: {
    width: 70,
    height: 90,
    backgroundColor: "#f1f1f1",
    borderRadius: 15,
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  text: {
    fontSize: 12,
    textAlign: "center",
    fontWeight: "500",
  },
});