import { View, Text, StyleSheet, ScrollView } from "react-native";

const shoes = [
"Shoes",
  "Ladies Shoes",
  "Kids Shoes",
  "Slippers",
  "Jooti",
  "Sandals",
  "Sports Shoes",
  "Formal Shoes",
  "Flip Flops",
  "Sneakers"
];

export default function ShoesCategory() {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.container}>
      {shoes.map((item, index) => (
        <View key={index} style={styles.box}>
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },

 box: {
  width: 70,          // 👈 upar jaisa same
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