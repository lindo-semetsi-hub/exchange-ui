import React from "react";
import { StyleSheet, Text, View } from "react-native";
import ActionButton from "../../components/ActionButton";
import BalanceCard from "../../components/BalanceCard";
import FeeRow from "../../components/FeeRow";
import Header from "../../components/Header";

const ExchangeScreen = () => {
  return (
    <View style={styles.container}>
      <Header />

      <BalanceCard currency="ETH" amount="12,695" balance="293.0187" />
      <BalanceCard currency="USD" amount="43,937.4" balance="12,987.21" />

      <Text style={styles.rate}>1 ETH = 3,461.02 USD</Text>

      <ActionButton label="Buy ETH" />

      <FeeRow label="Estimate fee" value="4.28 USD" />
      <FeeRow label="You will receive" value="43,941.68 USD" />
      <FeeRow label="Spread" value="0.2%" />
      <FeeRow label="Gas fee" value="0.0045 ETH" />
    </View>
  );
};

export default ExchangeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    padding: 20,
    paddingTop: 50,
  },
  rate: {
    color: "#94A3B8",
    textAlign: "center",
    marginVertical: 12,
    fontSize: 13,
  },
});