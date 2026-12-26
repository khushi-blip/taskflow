import { useState } from "react";
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onRename: (id: string, title: string) => void;
}

export function TaskCard({ task, onToggle, onDelete, onRename }: TaskCardProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  const startEditing = () => {
    setDraft(task.title);
    setEditing(true);
  };

  const save = () => {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== task.title) onRename(task.id, trimmed);
    setEditing(false);
  };

  const cancel = () => {
    setDraft(task.title);
    setEditing(false);
  };

  return (
    <li className={task.done ? "card done" : "card"}>
      <input
        type="checkbox"
        className="card-check"
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.done ? "active" : "done"}`}
      />

      {editing ? (
        <input
          className="card-edit"
          value={draft}
          autoFocus
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
          aria-label="Edit task title"
        />
      ) : (
        <button
          type="button"
          className="card-title"
          onDoubleClick={startEditing}
          title="Double-click to edit"
        >
          {task.title}
        </button>
      )}

      <span className={task.done ? "badge badge-done" : "badge badge-open"}>
        {task.done ? "Done" : "Open"}
      </span>

      {!editing && (
        <button type="button" className="icon-btn" onClick={startEditing} aria-label={`Edit "${task.title}"`}>
          Edit
        </button>
      )}
      <button
        type="button"
        className="icon-btn danger"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete "${task.title}"`}
      >
        Delete
      </button>
    </li>
  );
}
