import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../theme/ThemeContext";

type StatItemProps = {
  label: string;
  value: number;
};

export default function StatItem({ label, value }: StatItemProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.stat}>
      <Text style={[styles.value, { color: theme.text }]}>{value}</Text>
      <Text style={[styles.label, { color: theme.subtext }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  stat: { alignItems: "center" },
  value: { fontSize: 20, fontWeight: "bold" },
  label: { fontSize: 13 },
});