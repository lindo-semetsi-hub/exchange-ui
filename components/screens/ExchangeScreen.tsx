import { StyleSheet, View } from "react-native";
import BalanceCard from "../components/BalanceCard";
import Header from "../components/Header";

export default function ExchangeScreen() {
  return (
    <View style={styles.container}>
      <Header />
      <BalanceCard currency="ETH" amount="0.02034" />
      <BalanceCard currency="USD" amount="$38.10" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
});