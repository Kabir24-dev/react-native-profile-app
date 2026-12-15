import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme, type ThemeMode } from "../theme/ThemeContext";

const options: { label: string; value: ThemeMode }[] = [
  { label: "System", value: "system" },
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
];

export default function ThemeSelector() {
  const { theme, mode, setMode } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.card }]}>
      {options.map((option) => {
        const selected = mode === option.value;

        return (
          <Pressable
            key={option.value}
            style={[
              styles.option,
              selected && { backgroundColor: theme.primary },
            ]}
            onPress={() => setMode(option.value)}
          >
            <Text
              style={[
                styles.text,
                { color: selected ? theme.primaryText : theme.text },
              ]}
            >
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignSelf: "stretch",
    padding: 4,
    borderRadius: 12,
    marginBottom: 24,
  },
  option: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: "center",
  },
  text: { fontWeight: "600" },
});