import type { Filter, Task } from "../types/task";
import { TaskCard } from "./TaskCard";

interface TaskListProps {
  tasks: Task[];
  filter: Filter;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

const EMPTY_MESSAGES: Record<Filter, string> = {
  all: "No tasks yet. Add your first task above.",
  active: "Nothing open. Everything is done — nice work!",
  done: "No completed tasks yet. Tick one off and it will show up here.",
};

export function TaskList({ tasks, filter, onToggle, onDelete, onRename }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state" role="status">
        <p className="empty-title">All clear</p>
        <p>{EMPTY_MESSAGES[filter]}</p>
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onRename={onRename}
        />
      ))}
    </ul>
  );
}
