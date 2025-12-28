import React from "react";
import { StyleSheet, View } from "react-native";
import ActionButton from "../../components/ActionButton";
import BalanceCard from "../../components/BalanceCard";
import Header from "../../components/Header";

const ExchangeScreen = () => {
  return (
    <View style={styles.container}>
      <Header />

      <BalanceCard currency="ETH" amount="0.02034" />
      <BalanceCard currency="USD" amount="$38.10" />

      <ActionButton label="Send" onPress={() => {}} />
      <ActionButton label="Receive" onPress={() => {}} />
      <ActionButton label="Exchange" onPress={() => {}} />
    </View>
  );
};

export default ExchangeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#0F172A",
  },
});