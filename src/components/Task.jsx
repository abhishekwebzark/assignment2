import { useTasks } from "../context/TaskContext"

const PRIORITY_STYLES = {
  Low:    "bg-slate-500/20 text-slate-300 border border-slate-500/30",
  Medium: "bg-orange-500/20 text-orange-300 border border-orange-500/30",
  High:   "bg-red-500/20 text-red-400 border border-red-500/30",
}

function TaskCard({ task }) {
  const { deleteTask, setModal } = useTasks()

  const daysSince = Math.floor(
    (Date.now() - task.createdAt) / 86400000
  )
  const timeLabel =
    daysSince === 0 ? "Today" :
    daysSince === 1 ? "Yesterday" :
    `${daysSince}d ago`

  const handleDragStart = (e) => {
    e.dataTransfer.setData("taskId", task.id)
  }

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="rounded-xl p-4 mb-3 cursor-grab bg-white/5 border border-white/10 hover:border-white/25 hover:bg-white/10 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="flex justify-between items-center mb-2">
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${PRIORITY_STYLES[task.priority]}`}>
          {task.priority}
        </span>
        <div className="flex gap-1">
          <button
  onClick={() => setModal({ mode: "edit", task })}
  className="w-6 h-6 rounded-md text-slate-500 hover:text-blue-400 hover:bg-blue-500/10 transition-all duration-150 cursor-pointer text-sm"
>
  ✎
</button>
<button
  onClick={() => deleteTask(task.id)}
  className="w-6 h-6 rounded-md text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-150 cursor-pointer text-sm"
>
  ✕
</button>
        </div>
      </div>

      <p className="font-semibold text-sm text-white mb-1">
        {task.title}
      </p>

      {task.description && (
        <p className="text-xs text-slate-400 mb-2 line-clamp-2">
  {task.description}
</p>
      )}

     <p className="text-xs text-slate-500 mt-auto pt-1">{timeLabel}</p>
    </div>
  )
}

export default TaskCard
