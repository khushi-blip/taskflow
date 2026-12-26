import { useEffect } from "react";
import { AddTaskForm } from "../../components/AddTaskForm";
import { Header } from "../../components/Header";
import { TaskList } from "../../components/TaskList";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import type { Filter, Task } from "../../types/task";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "done", label: "Done" },
];

const SEED_TASKS: Task[] = [
  { id: "seed-1", title: "Scaffold TaskFlow with Vite and TypeScript", done: true, createdAt: 1 },
  { id: "seed-2", title: "Build Header, TaskBoard, TaskList and TaskCard", done: true, createdAt: 2 },
  { id: "seed-3", title: "Add, toggle and delete tasks", done: false, createdAt: 3 },
  { id: "seed-4", title: "Persist tasks with useLocalStorage", done: false, createdAt: 4 },
];

function newTask(title: string): Task {
  return {
    id: crypto.randomUUID(),
    title,
    done: false,
    createdAt: Date.now(),
  };
}

export function TaskBoard() {
  // State lives here, in the closest common parent, and flows down as props.
  const [tasks, setTasks] = useLocalStorage<Task[]>("taskflow:tasks", SEED_TASKS);
  const [filter, setFilter] = useLocalStorage<Filter>("taskflow:filter", "all");

  // Derived values are computed during render — no effect, no extra state.
  const openCount = tasks.filter((t) => !t.done).length;
  const visibleTasks = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  // Effects are for syncing with the outside world: here, the tab title.
  useEffect(() => {
    document.title =
      openCount === 0 ? "TaskFlow — all done" : `TaskFlow — ${openCount} open`;
  }, [openCount]);

  // Every update copies instead of mutating, and uses the updater form
  // because the next value depends on the previous one.
  const addTask = (title: string) => {
    setTasks((prev) => [newTask(title), ...prev]);
    if (filter === "done") setFilter("all");
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const renameTask = (id: string, title: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title } : t)),
    );
  };

  const clearDone = () => {
    setTasks((prev) => prev.filter((t) => !t.done));
  };

  const doneCount = tasks.length - openCount;

  return (
    <main className="board">
      <Header openCount={openCount} totalCount={tasks.length} />

      <AddTaskForm onAdd={addTask} />

      <div className="toolbar">
        <div className="filters" role="tablist" aria-label="Filter tasks">
          {FILTERS.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={filter === value}
              className={filter === value ? "filter active" : "filter"}
              onClick={() => setFilter(value)}
            >
              {label}
            </button>
          ))}
        </div>

        <p className="count" role="status">
          {openCount} open · {doneCount} done
        </p>

        {doneCount > 0 && (
          <button type="button" className="clear-btn" onClick={clearDone}>
            Clear done
          </button>
        )}
      </div>

      <TaskList
        tasks={visibleTasks}
        filter={filter}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onRename={renameTask}
      />

      <footer className="footer">
        Tasks and filter are saved in your browser — refresh the page and they stay.
        Double-click a task to edit it.
      </footer>
    </main>
  );
}
