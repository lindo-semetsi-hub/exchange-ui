import { StyleSheet, Text, View } from "react-native";

type BalanceCardProps = {
  currency: string;
  amount: string;
};

export default function BalanceCard({ currency, amount }: BalanceCardProps) {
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
    fontSize: 14,
  },
  amount: {
    fontSize: 24,
    fontWeight: "600",
    marginTop: 8,
  },
});