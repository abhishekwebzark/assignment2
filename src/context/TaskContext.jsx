import { createContext, useContext, useState } from "react"
import uselocalStorage from "../Hooks/localStoarage"

const TaskContext = createContext()

export function TaskProvider({ children }) {

  const [tasks, setTasks] = uselocalStorage("kanban_tasks", [])
  const [modal, setModal] = useState(null)

  const addTask = (task) => {
    setTasks([...tasks, task])
  }

  const editTask = (updatedTask) => {
    setTasks(tasks.map((t) =>
      t.id === updatedTask.id ? updatedTask : t
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  const moveTask = (id, newColumn) => {
    setTasks(tasks.map((t) =>
      t.id === id ? { ...t, column: newColumn } : t
    ))
  }

  return (
    <TaskContext.Provider value={{
      tasks,
      modal,
      addTask,
      editTask,
      deleteTask,
      moveTask,
      setModal,
    }}>
      {children}
    </TaskContext.Provider>
  )
}

export function useTasks() {
  return useContext(TaskContext)
}