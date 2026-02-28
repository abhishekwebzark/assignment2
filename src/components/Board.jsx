import { useTasks } from "../context/TaskContext"
import Column from "./Column"
import TaskModel from "./TaskModel"

const COLUMNS = ["To Do", "In Progress", "Done"]

function Board() {
  const { modal, setModal } = useTasks()

  return (
    <div
      className="min-h-screen p-6 bg-[#0d0d1a] "
  
    >

      {/* ── HEADER ── */}
      <div className="mx-auto mb-8 flex items-center justify-between bg-gradient-to-r from-amber-700 to-orange-500 px-8 py-5 rounded-2xl shadow-xl shadow-orange-900/40">
        <h1 className="text-3xl font-bold text-white tracking-wide drop-shadow-lg">
          Kanban Board
        </h1>
        <button
          onClick={() => setModal({
            mode: "add",
            defaultColumn: "To Do"
          })}
         className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-500 hover:bg-purple-600 shadow-md hover:shadow-purple-500/40 active:scale-95 transition-all duration-200 cursor-pointer"
          
        >
          + New Task
        </button>
      </div>

      {/* ── 3 COLUMNS ── */}
      <div className="max-w-6xl mx-auto flex gap-4 flex-col  gap-6 sm:flex-row items-start">
        {COLUMNS.map((column) => (
          <Column
            key={column}
            column={column}
          />
        ))}
      </div>

      {/* ── MODAL ── */}
      {modal && <TaskModel />}
      

    </div>
  )
}

export default Board