import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { getOrders } from "../../services/storageService";

export default function OrdersScreen() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    const data = await getOrders();
    setOrders(data || []);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      {orders.length === 0 ? (
        <Text>No orders yet</Text>
      ) : (
        orders.map((order) => (
          <View key={order.id} style={{ marginBottom: 15 }}>
            <Text>Order ID: {order.id}</Text>
            <Text>Total: ${order.total}</Text>
            <Text>Date: {order.date}</Text>
          </View>
        ))
      )}
    </View>
  );
}