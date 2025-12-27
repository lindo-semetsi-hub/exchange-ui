import React from "react";
import { StyleSheet, Text, View } from "react-native";

type BalanceCardProps = {
  currency: string;
  amount: string;
};

const BalanceCard: React.FC<BalanceCardProps> = ({ currency, amount }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.currency}>{currency}</Text>
      <Text style={styles.amount}>{amount}</Text>
    </View>
  );
};

export default BalanceCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1E293B",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  currency: {
    fontSize: 14,
    color: "#CBD5E1",
  },
  amount: {
    fontSize: 24,
    fontWeight: "600",
    marginTop: 8,
    color: "#FFFFFF",
  },
});