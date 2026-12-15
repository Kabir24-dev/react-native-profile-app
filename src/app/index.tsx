import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import InfoRow from "../components/InfoRow";
import SkillChip from "../components/SkillChip";
import StatItem from "../components/StatItem";
import { useTheme } from "../theme/ThemeContext";
import ThemeSelector from "../components/ThemeSelector";

const skills: string[] = [
  "React Native",
  "TypeScript",
  "Laravel",
  "PHP",
  "MySQL",
  "JavaScript",
];

export default function ProfileScreen() {
  const { theme } = useTheme();

  const [name, setName] = useState<string>("Kabir Alam");
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [isFollowing, setIsFollowing] = useState<boolean>(false);
  const [followers, setFollowers] = useState<number>(120);

  function handleFollow() {
    if (isFollowing) {
      setIsFollowing(false);
      setFollowers(followers - 1);
    } else {
      setIsFollowing(true);
      setFollowers(followers + 1);
    }
  }

  return (
    <ScrollView
      style={{ backgroundColor: theme.background }}
      contentContainerStyle={styles.content}
    >
      <ThemeSelector />

      <Image
        source={{ uri: "https://picsum.photos/300" }}
        style={[styles.avatar, { borderColor: theme.primary }]}
      />

      {isEditing ? (
        <TextInput
          style={[
            styles.nameInput,
            {
              color: theme.text,
              backgroundColor: theme.card,
              borderColor: theme.border,
            },
          ]}
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          placeholderTextColor={theme.subtext}
          autoFocus
        />
      ) : (
        <Text style={[styles.name, { color: theme.text }]}>{name}</Text>
      )}

      <Text style={[styles.role, { color: theme.subtext }]}>
        BCA Student, Full-stack Web Developer
      </Text>

      <View style={[styles.statsRow, { backgroundColor: theme.card }]}>
        <StatItem label="Posts" value={24} />
        <StatItem label="Followers" value={followers} />
        <StatItem label="Following" value={180} />
      </View>

      <View style={styles.buttonsRow}>
        <Pressable
          style={[
            styles.button,
            { borderColor: theme.primary, backgroundColor: theme.primary },
            isFollowing && { backgroundColor: "transparent" },
          ]}
          onPress={handleFollow}
        >
          <Text
            style={[
              styles.buttonText,
              { color: isFollowing ? theme.primary : theme.primaryText },
            ]}
          >
            {isFollowing ? "Following" : "Follow"}
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.button,
            { borderColor: theme.primary, backgroundColor: "transparent" },
          ]}
          onPress={() => setIsEditing(!isEditing)}
        >
          <Text style={[styles.buttonText, { color: theme.primary }]}>
            {isEditing ? "Save Name" : "Edit Name"}
          </Text>
        </Pressable>
      </View>

      <View style={[styles.section, { backgroundColor: theme.card }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>About</Text>
        <InfoRow label="Email" value="kabir@example.com" />
        <InfoRow label="College" value="SVIET" />
        <InfoRow label="Course" value="BCA" />
      </View>

      <View style={[styles.section, { backgroundColor: theme.card }]}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Skills</Text>
        <View style={styles.chips}>
          {skills.map((skill) => (
            <SkillChip key={skill} label={skill} />
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: "center", padding: 20, paddingBottom: 40 },
  themeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    alignSelf: "stretch",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    marginBottom: 12,
  },
  name: { fontSize: 24, fontWeight: "bold" },
  nameInput: {
    fontSize: 24,
    fontWeight: "bold",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 4,
    minWidth: 200,
    textAlign: "center",
  },
  role: { marginTop: 4, marginBottom: 20 },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignSelf: "stretch",
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  buttonsRow: { flexDirection: "row", gap: 12, marginBottom: 20 },
  button: {
    borderWidth: 2,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  buttonText: { fontWeight: "bold" },
  section: {
    alignSelf: "stretch",
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4 },
});