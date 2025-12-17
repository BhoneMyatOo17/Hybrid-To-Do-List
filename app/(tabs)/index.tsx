import { useFocusEffect } from '@react-navigation/native';
import Checkbox from 'expo-checkbox';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { deleteTask, getAllTasks } from '../../database/db';

const Index = () => {
  const [tasks, setTasks] = useState([]);
  const loadTasks = () => {
    const allTasks = getAllTasks();
    setTasks(allTasks);
  };
  useFocusEffect(
    React.useCallback(() => {
      loadTasks();
    }, [])
  );

  const handleDelete = (id: number) => {
    deleteTask(id);
    loadTasks();
  };
  return (

    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.formcontainer}>
        <Text style={styles.h1}>Your To-Do list</Text>
        {tasks.map((task: any) => (
          <View key={task.id} style={styles.cardcontainer}>
            <View>
              <Text style={styles.taskName}>{task.name}</Text>
              <View style={styles.dateAndTime}>
                {task.date && <Text>{task.date}</Text>}
                {task.time && <Text>{task.time}</Text>}
              </View>
              {task.description && <Text>{task.description}</Text>}
            </View>
            <View style={styles.check}>
              <Checkbox value={false} onValueChange={() => handleDelete(task.id)} />
            </View>
          </View>
        ))}
        <Pressable style={[styles.button, { backgroundColor: "#612cbcff" }]}
          onPress={() => router.push('/add')}
        ><Text style={styles.buttonText}>Add New Task</Text></Pressable>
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
    marginHorizontal: 10,
    marginVertical: 100,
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
  },
  buttonText: {
    color: "#fff",
    fontWeight: "medium",
    fontSize: 16,
  },
  cardcontainer: {
    backgroundColor: "#ffffffff",
    justifyContent: "space-between",
    flexDirection: "row",
    padding: 16,
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 12,
    marginTop: 10,
  },
  taskName: {
    fontWeight: "bold",
    fontSize: 24,
  },
  dateAndTime: {
    flexDirection: "row",
    gap: 3,
  },
  check: {
    flexDirection: "row",
    alignItems: "center"
  },

})
export default Index