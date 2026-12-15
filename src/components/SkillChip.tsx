import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../theme/ThemeContext";

type SkillChipProps = {
  label: string;
};

export default function SkillChip({ label }: SkillChipProps) {
  const { theme } = useTheme();

  return (
    <View style={[styles.chip, { backgroundColor: theme.chip }]}>
      <Text style={[styles.text, { color: theme.chipText }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 16,
  },
  text: { fontWeight: "600", fontSize: 13 },
});