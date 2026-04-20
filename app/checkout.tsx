import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";

import { getCart, saveCart, getOrders, saveOrders } from "../services/storageService";

export default function CheckoutScreen() {

  const router = useRouter();

  const handlePlaceOrder = async () => {
    try {

      const cart = await getCart();
      const orders = await getOrders();

      if (!cart || cart.length === 0) {
        Alert.alert("Cart empty");
        return;
      }

      const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      );

      const newOrder = {
        id: Date.now(),
        items: cart,
        total: total,
        date: new Date().toLocaleString()
      };

      const newOrders = [...(orders || []), newOrder];

      await saveOrders(newOrders);

      await saveCart([]);

      Alert.alert("Order success");

      router.replace("/(tabs)/orders");

    } catch (error) {
      console.log("Checkout error:", error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Checkout</Text>

      <TouchableOpacity
        style={styles.orderBtn}
        onPress={handlePlaceOrder}
      >
        <Text style={styles.orderText}>Place Order</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#fff"
  },

  title:{
    fontSize:28,
    fontWeight:"bold",
    marginBottom:40
  },

  orderBtn:{
    backgroundColor:"#53B175",
    padding:20,
    borderRadius:15,
    width:200,
    alignItems:"center"
  },

  orderText:{
    color:"#fff",
    fontSize:18,
    fontWeight:"bold"
  }
});