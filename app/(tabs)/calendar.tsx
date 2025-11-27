import React from "react";
import { SafeAreaView, View } from "react-native";
import { Calendar } from "react-native-calendars";

export default function CalendarScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ padding: 10 }}>
        <Calendar
          onDayPress={(day) => {
            console.log("Día seleccionado", day.dateString);
          }}
          theme={{
            arrowColor: "#007AFF",
            selectedDayBackgroundColor: "#007AFF",
            todayTextColor: "#007AFF",
            textDayFontSize: 16,
          }}
        />
      </View>
    </SafeAreaView>
  );
}
