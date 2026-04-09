import Header from "../../components/Header";
import CategoryList from "../../components/CategoryList";
import BannerSlider from "../../components/BannerSlider";
import ProductRow from "../../components/ProductRow";
import ShoesCategory from "../../components/ShoesCategory";

import { ScrollView } from "react-native";
import { useEffect, useState } from "react"; // ✅ ADDED

export default function HomeScreen() {

  const [products, setProducts] = useState([]); // ✅ ADDED

 useEffect(() => {
  fetch("http://localhost:5000/api/products")
    .then(res => res.json())
    .then(data => {
      console.log("DATA:", data);
      setProducts(data);
    })
    .catch(err => {
      console.log("API ERROR:", err);
    });
}, []); 

  return (
    <ScrollView>
      <Header />
      <CategoryList />
      <BannerSlider />
      <ShoesCategory />
      <ProductRow products={products} /> 
    </ScrollView>
  );
}