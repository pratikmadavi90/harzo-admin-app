import { View, Text, StyleSheet } from "react-native";

export default function BannerSlider() {
  return (
    <View style={styles.banner}>

      {/* TITLE */}
      <Text style={styles.title}>
        BIG INDIAN GROCERY SALE
      </Text>

      {/* OFFER */}
      <Text style={styles.offer}>
        UP TO 80% OFF
      </Text>

      {/* SMALL CARDS */}
      <View style={styles.grid}>

       {["Fruits & Vegetables", "Staples", "Cleaning & Household", "Dairy & Bakery"].map((item, index) => (
  <View key={index} style={styles.card}>
    <Text style={styles.cardText}>{item}</Text>
  </View>
))} 
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
 banner: {
  backgroundColor: "#0f766e",
  padding: 25,
  borderRadius: 15,
  marginTop: 20,   // 👈 IMPORTANT
  marginBottom: 10,
},

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  offer: {
    color: "yellow",
    marginTop: 5,
    fontWeight: "bold",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
    justifyContent: "space-between",
  },

  card: {
    backgroundColor: "#fff",
    width: "48%",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
  },

  cardText: {
    fontWeight: "600",
  },
});