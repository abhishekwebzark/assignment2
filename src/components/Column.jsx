import { useTasks } from "../context/TaskContext"
import Task from "./Task"

function Column({ column }) {

  const { tasks, moveTask, setModal } = useTasks()

  // Sirf is column ke tasks nikalo
  const columnTasks = tasks.filter(
    (task) => task.column === column
  )

  // Drop allow karne ke liye
  const handleDragOver = (e) => {
    e.preventDefault()
  }

  // Card drop hua — task ka column badlo
  const handleDrop = (e) => {
    const taskId = e.dataTransfer.getData("taskId")
    moveTask(taskId, column)
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="flex flex-col flex-1 rounded-2xl p-4 min-h-64 bg-white/5 border border-white/10 hover:border-white/20 transition-colors duration-200"
    >

      {/* ── HEADER ── */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className={`font-bold text-sm ${
  column === "To Do" ? "text-blue-400" :
  column === "In Progress" ? "text-yellow-400" :
  "text-green-400"
}`}>
  {column}
</span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
  column === "To Do" ? "bg-blue-500/20 text-blue-300" :
  column === "In Progress" ? "bg-yellow-500/20 text-yellow-300" :
  "bg-green-500/20 text-green-300"
}`}>
            {columnTasks.length}
          </span>
        </div>

        {/* Add Button */}
        <button
          onClick={() => setModal({
            mode: "add",
            defaultColumn: column
          })}
         className="w-7 h-7 rounded-lg text-slate-400 hover:text-white bg-white/10 hover:bg-white/20 transition-all duration-200 cursor-pointer font-bold"
        >
          +
        </button>
      </div>

      {/* ── DIVIDER ── */}
     <div className="mb-4 h-px bg-white/10" />

      {/* ── TASK CARDS ── */}
      {columnTasks.map((task) => (
        <Task
          key={task.id}
          task={task}
        />
      ))}

      {/* ── EMPTY STATE ── */}
      {columnTasks.length === 0 && (
       <div className="flex flex-col items-center justify-center py-10 text-slate-600 border-2 border-dashed border-white/10 rounded-xl mt-2">
  <p className="text-2xl mb-2 opacity-40">○</p>
  <p className="text-xs opacity-40 tracking-wide">Drop tasks here</p>
</div>
      )}

    </div>
  )
}

export default Column
