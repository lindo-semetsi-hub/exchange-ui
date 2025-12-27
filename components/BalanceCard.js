import { StyleSheet, Text, View } from "react-native";

export default function BalanceCard({ currency, amount }) {
  return (
    <View style={styles.card}>
      <Text style={styles.currency}>{currency}</Text>
      <Text style={styles.amount}>{amount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1C1C22",
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  currency: {
    color: "#A1A1AA",
    fontSize: 14,
  },
  amount: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "600",
    marginTop: 8,
  },
});