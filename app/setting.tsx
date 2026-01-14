import Footer from "@/components/Footer";
import { colors } from "@/constants/color";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const setting = () => {
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.backgound.theme,
        justifyContent: "center",
      }}
      edges={["top", "bottom"]}
    >
      <View style={[styles.container, { flex: 1, padding: 16 }]}>
        <View>
          <Text style={styles.mainTitle}>Settings</Text>
        </View>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Account</Text>
          <View
            style={[
              {
                flexDirection: "row",
                gap: 12,
                alignItems: "center",
                borderRadius: 13,
              },
              styles.minBlock,
            ]}
          >
            <Image
              style={{
                width: 42,
                height: 42,
                borderRadius: 21,
              }}
              source={{
                uri: "https://images.pexels.com/photos/33086273/pexels-photo-33086273.jpeg",
              }}
            />
            <View style={{ flexDirection: "column" }}>
              <Text
                style={{
                  color: colors.text.title,
                  fontWeight: "600",
                  fontSize: 18,
                }}
              >
                Yash thakur
              </Text>
              <Text style={styles.blockTitle}>yashshandilya87@gmail.com</Text>
            </View>
          </View>
        </View>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>APP Setting</Text>
          <View style={styles.largeblock}>
            <View
              style={[
                styles.minBlock,
                { borderTopLeftRadius: 13, borderTopRightRadius: 13 },
              ]}
            >
              <Ionicons
                name="notifications"
                style={[
                  styles.iconsLayout,
                  { backgroundColor: "#462a32" },
                  { color: "#f87171" },
                ]}
                size={15}
              />
              <Text style={styles.fontStyle}>Notifications</Text>
            </View>
            <View
              style={[
                styles.minBlock,
                {
                  borderColor: "#272F37",
                  borderTopWidth: 2,
                  borderBottomWidth: 2,
                },
              ]}
            >
              <Ionicons
                name="moon"
                style={[
                  styles.iconsLayout,
                  { backgroundColor: "#223655" },
                  { color: "#60a5fa" },
                ]}
                size={15}
              />
              <Text style={styles.fontStyle}>Appearance</Text>
            </View>
            <View
              style={[
                styles.minBlock,
                { borderBottomLeftRadius: 13, borderBottomRightRadius: 13 },
              ]}
            >
              <Ionicons
                name="language"
                style={[
                  styles.iconsLayout,
                  { backgroundColor: "#382d55" },
                  { color: "#c084fc" },
                ]}
                size={15}
              />
              <Text style={styles.fontStyle}>Language</Text>
            </View>
          </View>
        </View>
        <View style={styles.block}>
          <Text style={styles.blockTitle}>Support</Text>
          <View style={styles.largeblock}>
            <TouchableOpacity
              style={[
                styles.minBlock,
                {
                  borderTopLeftRadius: 13,
                  borderTopRightRadius: 13,
                  justifyContent: "space-between",
                },
              ]}
            >
              <Text style={styles.fontStyle}>Help & Feedback</Text>
              <Ionicons name="chevron-forward" size={18} color="#888" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.minBlock,
                {
                  justifyContent: "space-between",
                  borderColor: "#272F37",
                  borderTopWidth: 2,
                  borderBottomWidth: 2,
                },
              ]}
            >
              <Text style={styles.fontStyle}>Privacy Policy</Text>
              <Ionicons name="chevron-forward" size={18} color="#888" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.minBlock,
                {
                  borderBottomLeftRadius: 13,
                  borderBottomRightRadius: 13,
                  justifyContent: "space-between",
                },
              ]}
            >
              <Text style={styles.fontStyle}>About</Text>
              <Ionicons name="chevron-forward" size={18} color="#888" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <Footer />
    </SafeAreaView>
  );
};

export default setting;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    gap: 20,
  },
  mainTitle: {
    fontWeight: "bold",
    fontSize: 25,
    color: colors.text.title,
  },
  block: {
    flexDirection: "column",
    gap: 10,
    color: colors.text.title,
  },
  blockTitle: {
    color: colors.text.date,
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  iconsLayout: {
    padding: 7,
    width: 30,
    height: 30,
    borderRadius: 15,
  },
  fontStyle: {
    color: colors.text.task,
    fontSize: 16,
  },
  largeblock: {
    flexDirection: "column",
    borderRadius: 20,
    // padding: 16,
  },
  minBlock: {
    height: 55,
    padding: 8,
    backgroundColor: "#1c242d",
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },
});
