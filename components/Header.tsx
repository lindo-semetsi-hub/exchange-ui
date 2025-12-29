import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Header = () => {
  return (
    <View style={styles.container}>
      <TouchableOpacity>
        <Text style={styles.icon}>‹</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Exchange</Text>

      <TouchableOpacity>
        <Text style={styles.icon}>🔔</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 20,
  },
  title: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
  icon: {
    color: "#94A3B8",
    fontSize: 20,
  },
});