import { useMainStore } from "@/store/useMainStore";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const edit = () => {
  const router = useRouter();
  const [priority, setPriority] = useState<"low" | "medium" | "high">("low");
  const addTask = useMainStore((state) => state.addTask);
  const [taskObject, setTaskObject] = useState({
    taskId: "",
    taskName: "",
    taskDescription: "",
    taskPriority: "",
  });
  const SaveTask = () => {
    try {
      if (taskObject.taskName.trim() === "") {
        Alert.alert("Task title cannot be empty.");
        // Optionally, show an alert or notification to the user
        return;
      }
      const newTask = {
        taskId: taskObject.taskId || Date.now().toString(),
        taskName: taskObject.taskName.trim(),
        taskDescription: taskObject.taskDescription?.trim?.() || "",
        taskPriority: taskObject.taskPriority || priority || "low",
      };
      addTask(newTask);
      console.log("Task saved:", useMainStore.getState().tasks);
      router.back();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <View style={styles.wrapper}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => router.back()} hitSlop={10}>
            <Text style={styles.cancelText}>Cancel</Text>
          </Pressable>
          <Text style={styles.headerTitle}>New Task</Text>
          <Pressable hitSlop={10} onPress={SaveTask}>
            <Text style={styles.saveText}>Save</Text>
          </Pressable>
        </View>

        {/* Title Input */}
        <View style={styles.titleSection}>
          <TextInput
            style={styles.titleInput}
            placeholder="What needs to be done?"
            placeholderTextColor="#475569"
            value={taskObject.taskName}
            onChangeText={(text) =>
              setTaskObject({ ...taskObject, taskName: text })
            }
          />
        </View>

        {/* Description Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DESCRIPTION</Text>
          <View style={styles.descriptionBox}>
            <TextInput
              style={styles.descriptionInput}
              placeholder="Add details, notes, or subtasks..."
              placeholderTextColor="#475569"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              value={taskObject.taskDescription}
              onChangeText={(text) =>
                setTaskObject({ ...taskObject, taskDescription: text })
              }
            />
          </View>
        </View>

        {/* Details Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>DETAILS</Text>

          <TouchableOpacity style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <View style={styles.iconBox}>
                <Ionicons name="calendar" size={20} color="#3b82f6" />
              </View>
              <Text style={styles.detailText}>Due Date</Text>
            </View>
            <View style={styles.detailRight}>
              <Text style={styles.detailValue}>Select Date</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748b" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.detailRow}>
            <View style={styles.detailLeft}>
              <View style={styles.iconBox}>
                <Ionicons name="notifications" size={20} color="#a855f7" />
              </View>
              <Text style={styles.detailText}>Remind Me</Text>
            </View>
            <View style={styles.detailRight}>
              <Text style={styles.detailValue}>None</Text>
              <Ionicons name="chevron-forward" size={18} color="#64748b" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Priority Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>PRIORITY</Text>
          <View style={styles.priorityRow}>
            <TouchableOpacity
              style={[
                styles.priorityButton,
                priority === "low" && styles.priorityButtonActive,
              ]}
              onPress={() =>
                setTaskObject({ ...taskObject, taskPriority: "low" })
              }
            >
              <Ionicons
                name="flag"
                size={16}
                color={
                  taskObject.taskPriority === "low" ? "#10b981" : "#64748b"
                }
              />
              <Text
                style={[
                  styles.priorityText,
                  taskObject.taskPriority === "low" &&
                    styles.priorityTextActive,
                ]}
              >
                Low
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.priorityButton,
                priority === "medium" && styles.priorityButtonActive,
              ]}
              onPress={() => setPriority("medium")}
            >
              <Ionicons
                name="flag"
                size={16}
                color={priority === "medium" ? "#f59e0b" : "#64748b"}
              />
              <Text
                style={[
                  styles.priorityText,
                  priority === "medium" && styles.priorityTextActive,
                ]}
              >
                Medium
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.priorityButton,
                priority === "high" && styles.priorityButtonActive,
              ]}
              onPress={() => setPriority("high")}
            >
              <Ionicons
                name="flag"
                size={16}
                color={priority === "high" ? "#ef4444" : "#64748b"}
              />
              <Text
                style={[
                  styles.priorityText,
                  priority === "high" && styles.priorityTextActive,
                ]}
              >
                High
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default edit;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  wrapper: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    marginBottom: 8,
  },
  cancelText: {
    color: "#64748b",
    fontSize: 16,
  },
  headerTitle: {
    color: "#f1f5f9",
    fontSize: 18,
    fontWeight: "600",
  },
  saveText: {
    color: "#3b82f6",
    fontSize: 16,
    fontWeight: "600",
  },
  titleSection: {
    marginBottom: 24,
  },
  titleInput: {
    color: "#f1f5f9",
    fontSize: 18,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#1e293b",
  },
  section: {
    marginBottom: 28,
  },
  sectionLabel: {
    color: "#64748b",
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  descriptionBox: {
    backgroundColor: "#1e293b",
    borderRadius: 8,
    padding: 12,
    minHeight: 100,
  },
  descriptionInput: {
    color: "#f1f5f9",
    fontSize: 14,
    minHeight: 80,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#1e293b",
    borderRadius: 8,
    padding: 14,
    marginBottom: 10,
  },
  detailLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: "#0f172a",
    alignItems: "center",
    justifyContent: "center",
  },
  detailText: {
    color: "#f1f5f9",
    fontSize: 15,
  },
  detailRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  detailValue: {
    color: "#64748b",
    fontSize: 14,
  },
  priorityRow: {
    flexDirection: "row",
    gap: 10,
  },
  priorityButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    backgroundColor: "#1e293b",
    borderRadius: 8,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#1e293b",
  },
  priorityButtonActive: {
    borderColor: "#10b981",
  },
  priorityText: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "500",
  },
  priorityTextActive: {
    color: "#f1f5f9",
  },
});
