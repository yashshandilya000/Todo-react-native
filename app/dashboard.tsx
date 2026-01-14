import Footer from "@/components/Footer";
import { colors } from "@/constants/color";
// import { Button } from '@react-navigation/elements'
import { useMainStore } from "@/store/useMainStore";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const _layout = () => {
  const date = () => {
    const days = [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ];
    const temp = new Date().toDateString().split(" ");
    const day = new Date().getDay();
    temp[0] = days[day - 1];
    return `${temp[0]}, ${temp[2]} ${temp[1]}`;
  };
  const TaskData = useMainStore((state) => state.tasks);

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <View style={styles.container}>
        <View style={styles.wrapper}>
          <View style={styles.wrapperHeader}>
            <Text style={styles.Header}>{date()}</Text>
            <Text style={styles.title}>My Tasks</Text>
          </View>
          <View style={styles.wrapperTask}>
            {TaskData.map((task: any, index: number) => (
              <Pressable
                key={task?.taskId ?? index}
                style={styles.button}
                onPress={() => router.push("/retask")}
              >
                <View style={styles.taskDetail}>
                  <View style={styles.taskIndicate}></View>
                  <Text style={styles.taskText}>
                    {task?.taskName ?? "Untitled Task"}
                  </Text>
                </View>
              </Pressable>
            ))}
            {/* <Pressable style={styles.button}>
              <View style={styles.taskDetail}>
                <View style={styles.taskIndicate}></View>
                <Text style={styles.taskText}>Buy groceries for dinner</Text>
              </View>
            </Pressable> */}
            <Pressable
              style={styles.editBtn}
              hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
              accessibilityLabel="Add task"
              onPress={() => router.push("/edit")}
            >
              <Ionicons name="add" size={30} color={colors.text.title} />
            </Pressable>
          </View>
        </View>
        <Footer />
      </View>
    </SafeAreaView>
  );
};

export default _layout;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#101922",
    flex: 1,
    // flexDirection: 'column',
    // gap: 20,
  },
  wrapper: {
    padding: 18,
    flex: 1,
    flexDirection: "column",
    gap: 20,
  },
  wrapperHeader: {
    flexDirection: "column",
    gap: 5,
  },
  Header: {
    color: colors.text.date,
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 25,
    color: colors.text.title,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#1c242d",
    padding: 15,
    borderRadius: 10,
  },
  taskDetail: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  taskIndicate: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border.inactive,
    // backgroundColor: colors.text.active,
  },
  taskText: {
    color: colors.text.task,
    fontSize: 14,
    fontWeight: 400,
  },
  wrapperTask: {
    flex: 1,
    // backgroundColor: "#fff",
    flexDirection: "column",
    gap: 15,
    position: "relative",
  },
  editBtn: {
    position: "absolute",
    bottom: 18,
    right: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.text.active,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
});
