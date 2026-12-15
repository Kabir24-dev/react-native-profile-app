export type Theme = {
  background: string;
  card: string;
  text: string;
  subtext: string;
  primary: string;
  primaryText: string;
  border: string;
  chip: string;
  chipText: string;
};

export const lightTheme: Theme = {
  background: "#F2F4F8",
  card: "#FFFFFF",
  text: "#111827",
  subtext: "#6B7280",
  primary: "#E11D48",
  primaryText: "#FFFFFF",
  border: "#E5E7EB",
  chip: "#E0E7FF",
  chipText: "#3730A3",
};

export const darkTheme: Theme = {
  background: "#0F172A",
  card: "#1E293B",
  text: "#F8FAFC",
  subtext: "#94A3B8",
  primary: "#818CF8",
  primaryText: "#0F172A",
  border: "#334155",
  chip: "#312E81",
  chipText: "#C7D2FE",
};