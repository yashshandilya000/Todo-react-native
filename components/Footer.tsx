import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const Footer = () => {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = pathname === "/dashboard";
  const isCalendar = pathname === "/calander";
  const isSettings = pathname === "/setting";
  return (
    <View style={styles.container}>
      <Pressable
        style={styles.wrapperIcons}
        onPress={() => router.push("/dashboard")}
      >
        <Ionicons
          name="checkmark"
          size={20}
          style={isActive ? styles.active : styles.icons}
        />
        <Text style={isActive ? styles.activeText : styles.text}>Tasks</Text>
      </Pressable>
      <Pressable
        style={styles.wrapperIcons}
        onPress={() => router.push("/calander")}
      >
        <Ionicons
          name="calendar"
          size={20}
          style={isCalendar ? styles.active : styles.icons}
        />
        <Text style={isCalendar ? styles.activeText : styles.text}>
          Calendar
        </Text>
      </Pressable>
      <Pressable
        style={styles.wrapperIcons}
        onPress={() => router.push("/setting")}
      >
        <Ionicons
          name="settings"
          size={20}
          style={isSettings ? styles.active : styles.icons}
        />
        <Text style={isSettings ? styles.activeText : styles.text}>
          Settings
        </Text>
      </Pressable>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  container: {
    height: "10%",
    borderTopColor: "#242d36",
    borderTopWidth: 2,
    backgroundColor: "#1b2026",
    paddingVertical: 10,
    paddingHorizontal: 30,
    flexDirection: "row",
    justifyContent: "space-between",
    // flex: 1,
  },
  text: {
    fontSize: 13,
    color: "#9dabb9",
  },
  wrapperIcons: {
    alignItems: "center",
    flexDirection: "column",
    gap: 2,
    marginBottom: 10,
  },
  icons: {
    color: "#9dabb9",
  },
  active: {
    color: "#2b8cee",
  },
  activeText: {
    color: "#2b8cee",
    fontSize: 13,
  },
});
