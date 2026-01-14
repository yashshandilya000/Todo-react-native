import Footer from "@/components/Footer";
import { colors } from "@/constants/color";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const calander = () => {
  //variables
  const dayName = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const monthName = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const [isActive, setisActive] = React.useState(false);
  const [selectedMonth, setselectedMonth] = React.useState("January");
  const ScreenWidth = useWindowDimensions().width;
  const Flexbasic = (ScreenWidth - 32) / 7; //32 is padding 16+16

  //arrows functions
  const CreateCalander = () => {
    const year = new Date().getFullYear();
    // find month index case-insensitively
    let monthIndex = monthName.findIndex(
      (m) => m.toLowerCase() === selectedMonth.toLowerCase()
    );
    if (monthIndex < 0) monthIndex = new Date().getMonth();

    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
    const firstDayIndex = new Date(year, monthIndex, 1).getDay(); // 0..6 (Sun..Sat)

    const matrix: Array<number | null> = [];
    // add blanks for days before the 1st so day numbers align under correct weekday
    for (let i = 0; i < firstDayIndex; i++) matrix.push(null);
    // add the days of the month
    for (let d = 1; d <= daysInMonth; d++) matrix.push(d);
    // pad the end so total length is a multiple of 7 (complete weeks)
    while (matrix.length % 7 !== 0) matrix.push(null);
    return matrix;
  };
  const handleMonthSelect = (month: string) => {
    setselectedMonth(month);
    setisActive(false);
  };
  const date = () => {
    const dates = new Date().getDate();
    const Month = monthName[new Date().getMonth()];
    const Year = new Date().getFullYear();
    return `${dates} ${Month} ${Year}`;
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
      <View style={[styles.maincontainer, { flex: 1 }]}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setisActive(!isActive)}>
            <Text style={styles.selectedMonthText}>{selectedMonth}, 2026 </Text>
            {isActive && (
              <View style={styles.containerDropdown}>
                {monthName.map((month) => (
                  <Text
                    key={month}
                    style={styles.dropDown}
                    onPress={() => handleMonthSelect(month)}
                  >
                    {month}
                  </Text>
                ))}
              </View>
            )}
          </TouchableOpacity>
          <Ionicons name="search" color={"#9DABB9"} size={18} />
        </View>
        <View style={styles.dateWrapper}>
          {dayName.map((day) => (
            <View key={day} style={{ width: Flexbasic, alignItems: "center" }}>
              <Text style={styles.dayText}>{day}</Text>
            </View>
          ))}
        </View>
        <View style={styles.dayWrapper}>
          {CreateCalander().map((date, idx) => (
            <View key={idx} style={{ width: Flexbasic, alignItems: "center" }}>
              <Text style={styles.dayText}>{date ?? ""}</Text>
            </View>
          ))}
        </View>
        <View style={styles.midTitle}>
          <Text style={styles.subHeading}>Schedule</Text>
          <Text style={styles.title}>{date()}</Text>
        </View>
        <View style={{ flex: 1, position: "relative" }}>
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
    </SafeAreaView>
  );
};

export default calander;

const styles = StyleSheet.create({
  subHeading: {
    color: colors.text.date,
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  title: {
    fontSize: 22,
    color: colors.text.title,
  },
  midTitle: {
    paddingTop: 20,
    paddingHorizontal: 16,
    flexDirection: "column",
    // gap: 8,
    marginBottom: 8,
  },
  container: {
    backgroundColor: colors.backgound.theme,
    flex: 1,
  },
  maincontainer: {
    backgroundColor: colors.backgound.theme,
    flex: 1,
    // padding: 16,
    alignContent: "center",
  },
  header: {
    paddingTop: 16,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dateWrapper: {
    paddingHorizontal: 16,
    alignContent: "center",
    width: "100%",
    flexDirection: "row",
  },
  dayWrapper: {
    paddingHorizontal: 16,
    width: "100%",
    flexWrap: "wrap",
    borderBottomColor: "#242d36",
    borderBottomWidth: 1,
    flexDirection: "row",
  },
  dayText: {
    marginVertical: 10,
    alignContent: "center",
    color: colors.text.date,
    fontSize: 16,
  },
  selectedMonthText: {
    color: colors.text.title,
    fontSize: 20,
  },
  dropDown: {
    paddingLeft: 10,
    marginVertical: 6,
    color: colors.text.title,
    fontSize: 16,
    // paddingVertical: 8,
    // paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#030709ff",
    // borderWidth: 1,
    // borderColor: '#1f2a30',
  },
  containerDropdown: {
    top: 0,
    zIndex: 50,
    position: "absolute",
    backgroundColor: "#000609e2",
    minWidth: 160,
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
