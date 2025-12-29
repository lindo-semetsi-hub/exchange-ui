import React from "react";
import { StyleSheet, Text, View } from "react-native";

type FeeRowProps = {
  label: string;
  value: string;
};

const FeeRow = ({ label, value }: FeeRowProps) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
};

export default FeeRow;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },
  label: {
    color: "#94A3B8",
    fontSize: 13,
  },
  value: {
    color: "#E5E7EB",
    fontSize: 13,
  },
});