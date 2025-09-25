import { useEffect, useMemo, useState } from "react";
import Home from "./Home";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";
import EmptyState from "./EmptyState";

const STORAGE_KEY = "todo.v1";

export default function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (label) => {
    const trimmed = label.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), label: trimmed, done: false },
    ]);
  };

  const deleteTask = (id) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

  const toggleDone = (id) =>
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

  const remaining = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);

  return (
    <Home>
      <div className="container py-5" style={{ maxWidth: 640 }}>
        <h1 className="display-6 fw-semibold text-center mb-4">Todo List</h1>

        <TodoInput onAdd={addTask} />

        <div className="card shadow-sm mt-3">
          <div className="card-body p-0">
            {tasks.length === 0 ? (
              <EmptyState />
            ) : (
              <TodoList
                tasks={tasks}
                onDelete={deleteTask}
                onToggleDone={toggleDone}
              />
            )}
          </div>
          <div className="card-footer d-flex justify-content-between small">
            <span className="text-body-secondary">
              {tasks.length === 0
                ? "No tasks"
                : `${remaining} of ${tasks.length} remaining`}
            </span>
            <span className="text-body-secondary">(Delete shows on hover)</span>
          </div>
        </div>
      </div>
    </Home>
  );
}
