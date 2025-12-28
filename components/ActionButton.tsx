import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

export type ActionButtonProps = {
  label: string;
  onPress: () => void;
};

const ActionButton = ({ label, onPress }: ActionButtonProps) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

export default ActionButton;

const styles = StyleSheet.create({
  button: {
    marginTop: 12,
    paddingVertical: 14,
    borderRadius: 10,
    backgroundColor: "#1c1c1dff",
    alignItems: "center",
  },
  label: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "500",
  },
});