import { useEffect, useRef, useState } from "react";

interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // DOM access belongs in an effect: the ref only exists after mount.
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setTitle("");
    inputRef.current?.focus();
  };

  return (
    <form className="add-form" onSubmit={submit}>
      <label className="sr-only" htmlFor="new-task">
        New task title
      </label>
      <input
        id="new-task"
        ref={inputRef}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What needs to be done?"
        autoComplete="off"
      />
      <button type="submit" disabled={!title.trim()}>
        Add task
      </button>
    </form>
  );
}
