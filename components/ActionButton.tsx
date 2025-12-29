import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

type ActionButtonProps = {
  label: string;
};

const ActionButton = ({ label }: ActionButtonProps) => {
  return (
    <TouchableOpacity style={styles.button}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  );
};

export default ActionButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 16,
    borderRadius: 30,
    marginVertical: 20,
  },
  text: {
    color: "#020617",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});