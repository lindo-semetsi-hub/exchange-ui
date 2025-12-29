import React from "react";
import { StyleSheet, Text, View } from "react-native";

type BalanceCardProps = {
  currency: string;
  amount: string;
  balance: string;
};

const BalanceCard = ({ currency, amount, balance }: BalanceCardProps) => {
  return (
    <View style={styles.card}>
      <Text style={styles.currency}>{currency}</Text>
      <Text style={styles.amount}>{amount}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Balance</Text>
        <Text style={styles.subAmount}>{balance}</Text>
      </View>
    </View>
  );
};

export default BalanceCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#0F172A",
    borderRadius: 20,
    padding: 20,
    marginBottom: 14,
  },
  currency: {
    color: "#CBD5F5",
    fontSize: 14,
    marginBottom: 8,
  },
  amount: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "700",
  },
  row: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  label: {
    color: "#94A3B8",
    fontSize: 12,
  },
  subAmount: {
    color: "#94A3B8",
    fontSize: 12,
  },
});