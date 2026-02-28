import { useState } from "react"
import { useTasks } from "../context/TaskContext"

function generateId() {
  return Math.random().toString(36).substr(2, 9)
}

function TaskModal() {
  const { modal, setModal, addTask, editTask } = useTasks()

  const [form, setForm] = useState({
    title:       modal.mode === "edit" ? modal.task.title       : "",
    description: modal.mode === "edit" ? modal.task.description : "",
    priority:    modal.mode === "edit" ? modal.task.priority    : "Medium",
    column:      modal.mode === "edit" ? modal.task.column      : modal.defaultColumn,
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return

    if (modal.mode === "edit") {
      editTask({
        ...modal.task,
        ...form
      })
    } else {
      addTask({
        ...form,
        id: generateId(),
        createdAt: Date.now()
      })
    }

    setModal(null)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
      
      onClick={() => setModal(null)}
    >
      <div
        className="rounded-2xl p-6 w-full max-w-md"
        style={{
          background: "#1a1a2e",
          border: "1px solid rgba(255,255,255,0.08)"
        }}
        onClick={(e) => e.stopPropagation()}
      >

        {/* Heading */}
        <h2 className="text-xl font-bold text-white mb-5">
          {modal.mode === "edit" ? "Edit Task" : "New Task"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Title */}
          <div>
            <label className="text-xs text-slate-400 mb-1 block">
              Title *
            </label>
            <input
              className="w-full rounded-lg px-3 py-2 text-sm text-white outline-none"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)"
              }}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Kya karna hai?"
              autoFocus
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-xs text-slate-400 mb-1 block">
              Description
            </label>
            <textarea
              className="w-full rounded-lg px-3 py-2 text-sm text-white outline-none resize-none"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)"
              }}
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Detail mein batao..."
            />
          </div>

          {/* Priority + Column */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400 mb-1 block">
                Priority
              </label>
              <select
                className="w-full rounded-lg px-3 py-2 text-sm text-white outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)"
                }}
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value })}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-slate-400 mb-1 block">
                Column
              </label>
              <select
                className="w-full rounded-lg px-3 py-2 text-sm text-white outline-none"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)"
                }}
                value={form.column}
                onChange={(e) => setForm({ ...form, column: e.target.value })}
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 py-2 rounded-lg font-semibold text-sm text-white"
              style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            >
              {modal.mode === "edit" ? "Save Changes" : "Add Task"}
            </button>
            <button
              type="button"
              onClick={() => setModal(null)}
              className="px-4 py-2 rounded-lg text-sm text-slate-400"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              Cancel
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default TaskModal
