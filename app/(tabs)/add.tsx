import { addTask } from '@/database/db';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Label } from '@react-navigation/elements';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const add = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState<Date | null>(new Date());
  const [time, setTime] = useState<Date | null>(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [dateEnabled, setDateEnabled] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [timeEnabled, setTimeEnabled] = useState(false);


  const handleAddTask = () => {
    if (!name.trim()) {
      alert('Please enter a task name');
      return;
    }

    const dateString = date ? date.toLocaleDateString() : null;
    const timeString = time ? time.toLocaleTimeString() : null;

    addTask(name, description, dateString, timeString);

    alert('Task saved!');
    router.back();
  };

  return (

    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.formcontainer}>
        <Text style={styles.h1}>Add a Task</Text>
        <Label style={styles.label}>Task Name</Label>
        <TextInput
          placeholder='Task Name'
          style={styles.input}
          value={name}
          onChangeText={setName}
        ></TextInput>

        <View style={styles.row}>
          <Label style={styles.label2}>Pick Date</Label>
          <Switch
            value={dateEnabled}
            trackColor={{ false: '#767577', true: '#7d4fcdff' }}
            thumbColor={dateEnabled ? '#612cbcff' : '#c4c4c4ff'}
            ios_backgroundColor="#3e3e3e"
            onValueChange={(value) => {
              setDateEnabled(value);
              if (!value) setDate(null);
            }} />
        </View>
        {dateEnabled && (
          <>
            <Pressable
              onPress={() => setShowDatePicker(true)}
              style={styles.input}
            ><Text>{date ? date.toLocaleDateString() : "Select Date."}</Text></Pressable>
            {showDatePicker && (
              <DateTimePicker
                value={date || new Date()}
                mode='date'
                onChange={(event, selectedDate) => {
                  setShowDatePicker(false);
                  if (selectedDate) {
                    setDate(selectedDate);
                  }
                }
                }
              />)}
          </>
        )}
        <View style={styles.row}>
          <Label style={styles.label2}>Pick Time</Label>
          <Switch
            trackColor={{ false: '#767577', true: '#7d4fcdff' }}
            thumbColor={timeEnabled ? '#612cbcff' : '#c4c4c4ff'}
            ios_backgroundColor="#3e3e3e"
            value={timeEnabled}
            onValueChange={(value) => {
              setTimeEnabled(value);
              if (!value) setTime(null);
            }} />
        </View>
        {timeEnabled && (
          <>
            <Pressable
              onPress={() => setShowTimePicker(true)}
              style={styles.input}
            ><Text>{time ? time.toLocaleTimeString() : "Select Time."}</Text></Pressable>
            {showTimePicker && (
              <DateTimePicker
                value={time || new Date()}
                mode='time'
                onChange={(event, selectedTime) => {
                  setShowTimePicker(false);
                  if (selectedTime) {
                    setTime(selectedTime);
                  }
                }
                }
              />)}
          </>
        )}

        <Label style={styles.label}>Describe your task (Optional) </Label>
        <TextInput
          placeholder='Write some notes....'
          multiline={true}
          numberOfLines={4}
          style={styles.multiline}
          value={description}
          onChangeText={setDescription}
        ></TextInput>
        <View style={styles.row}>
          <Pressable style={[styles.button, { backgroundColor: "#612cbcff" }]} onPress={handleAddTask}><Text style={styles.buttonText}>Add</Text></Pressable>
          <Pressable style={[styles.button, { backgroundColor: "#818181ff" }]}><Text style={styles.buttonText}>Clear</Text></Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>

  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#bce5ffff"
  },
  formcontainer: {
    borderRadius: 13,
    padding: 40,
    marginHorizontal: 40,
    marginVertical: 120,
    backgroundColor: "#ffffffff"
  },
  h1: {
    fontSize: 30,
    textAlign: "center",
    marginBottom: 12,
  },
  label: {
    color: "#612cbcff",
    textAlign: "left",
    margin: 5,
  },
  row: {
    marginTop: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  label2: {
    color: "#612cbcff",
    textAlign: "left",
    padding: 10,
    margin: 5,
  },
  input: {
    borderWidth: 1,
    padding: 12,
    borderRadius: 12,
    borderColor: "#612cbcff"
  },
  multiline: {
    borderWidth: 1,
    padding: 12,
    height: 100,
    textAlignVertical: "top",
    borderRadius: 12,
    borderColor: "#612cbcff"
  },
  button: {
    paddingVertical: 16,
    textAlign: "center",
    alignItems: "center",
    marginTop: 24,
    borderRadius: 12,
    width: 110,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "medium",
    fontSize: 16,
  }
})
export default add