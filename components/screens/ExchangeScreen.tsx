import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Header: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exchange</Text>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0F172A", // dark background
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
  },
});