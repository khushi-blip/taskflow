interface HeaderProps {
  openCount: number;
  totalCount: number;
}

export function Header({ openCount, totalCount }: HeaderProps) {
  return (
    <header className="header">
      <div>
        <p className="eyebrow">React 18 · TypeScript</p>
        <h1>TaskFlow</h1>
        <p className="subtitle">Add a task, tick it off, keep the board moving.</p>
      </div>
      <div className="header-stat" aria-label={`${openCount} open tasks`}>
        <strong>{openCount}</strong>
        <span>
          open {openCount === 1 ? "task" : "tasks"}
          {totalCount > 0 ? ` of ${totalCount}` : ""}
        </span>
      </div>
    </header>
  );
}
