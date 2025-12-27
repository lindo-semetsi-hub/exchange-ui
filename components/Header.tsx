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
    paddingVertical: 10,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "FFFFFF"
  },
});