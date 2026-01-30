import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

// API BASE_URL - Update this when backend is ready
// const BASE_URL = "http://192.168.0.181:8080/api";

// MOCK DATA - Using local demo data for now
const MOCK_PRODUCTS = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 1999,
    image: "https://picsum.photos/200/200?random=1",
    category: "Electronics",
    description: "High-quality wireless headphones with noise cancellation",
  },
  {
    id: "2",
    name: "Smart Watch",
    price: 4999,
    image: "https://picsum.photos/200/200?random=2",
    category: "Electronics",
    description: "Feature-rich smartwatch with health tracking",
  },
  {
    id: "3",
    name: "Running Shoes",
    price: 2499,
    image: "https://picsum.photos/200/200?random=3",
    category: "Fashion",
    description: "Comfortable and durable running shoes",
  },
  {
    id: "4",
    name: "Backpack",
    price: 1299,
    image: "https://picsum.photos/200/200?random=4",
    category: "Fashion",
    description: "Spacious and lightweight backpack",
  },
  {
    id: "5",
    name: "Coffee Maker",
    price: 3499,
    image: "https://picsum.photos/200/200?random=5",
    category: "Home",
    description: "Automatic coffee maker with timer",
  },
  {
    id: "6",
    name: "Desk Lamp",
    price: 899,
    image: "https://picsum.photos/200/200?random=6",
    category: "Home",
    description: "LED desk lamp with adjustable brightness",
  },
];

const api = axios.create({
  baseURL: "", // No base URL while backend is down
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Add auth token to requests
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Auth APIs - Using mock data
export const authAPI = {
  login: async (identifier: string, password: string) => {
    console.log("[MOCK] Login request for:", identifier);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true };
  },

  signup: async (name: string, email: string, password: string) => {
    console.log("[MOCK] Signup request for:", email);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true };
  },
};

// Products APIs - Using mock data
export const productsAPI = {
  getAll: async () => {
    console.log("[MOCK] Fetching all products");
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 300));
    return MOCK_PRODUCTS;
  },

  getById: async (id: string) => {
    console.log("[MOCK] Fetching product:", id);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200));
    return MOCK_PRODUCTS.find((p) => p.id === id) || null;
  },
};

// Cart APIs (local storage for now, can be connected to backend later)
export const cartAPI = {
  getCart: async () => {
    const cart = await AsyncStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
  },

  addToCart: async (product: any, quantity: number = 1) => {
    const cart = await cartAPI.getCart();
    const existingIndex = cart.findIndex((item: any) => item.id === product.id);

    if (existingIndex >= 0) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    await AsyncStorage.setItem("cart", JSON.stringify(cart));
    return cart;
  },

  updateQuantity: async (productId: string, quantity: number) => {
    const cart = await cartAPI.getCart();
    const index = cart.findIndex((item: any) => item.id === productId);

    if (index >= 0) {
      if (quantity <= 0) {
        cart.splice(index, 1);
      } else {
        cart[index].quantity = quantity;
      }
    }

    await AsyncStorage.setItem("cart", JSON.stringify(cart));
    return cart;
  },

  removeFromCart: async (productId: string) => {
    const cart = await cartAPI.getCart();
    const filteredCart = cart.filter((item: any) => item.id !== productId);
    await AsyncStorage.setItem("cart", JSON.stringify(filteredCart));
    return filteredCart;
  },

  clearCart: async () => {
    await AsyncStorage.setItem("cart", JSON.stringify([]));
    return [];
  },
};

export default api;
