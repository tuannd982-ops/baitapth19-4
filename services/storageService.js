import AsyncStorage from '@react-native-async-storage/async-storage'

/* USER */

export const saveUser = async (user) => {
  try {
    await AsyncStorage.setItem("user", JSON.stringify(user))
  } catch (error) {
    console.log("Save user error:", error)
  }
}

export const getUser = async () => {
  try {
    const data = await AsyncStorage.getItem("user")
    return data ? JSON.parse(data) : null
  } catch (error) {
    console.log(error)
  }
}

export const logoutUser = async () => {
  try {
    await AsyncStorage.removeItem("user")
  } catch (error) {
    console.log(error)
  }
}

/* CART */

export const saveCart = async (cart) => {
  try {
    await AsyncStorage.setItem("cart", JSON.stringify(cart))
  } catch (error) {
    console.log(error)
  }
}

export const getCart = async () => {
  try {
    const data = await AsyncStorage.getItem("cart")
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.log(error)
  }
}

/* ORDERS */

export const saveOrders = async (orders) => {
  try {
    await AsyncStorage.setItem("orders", JSON.stringify(orders))
  } catch (error) {
    console.log(error)
  }
}

export const getOrders = async () => {
  try {
    const data = await AsyncStorage.getItem("orders")
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.log(error)
  }
}