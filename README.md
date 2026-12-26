# TaskFlow — Assignment 1 (React 18 Training, Session 1)

A static task board built with Vite, TypeScript and React 18 (pinned).

**Live demo:** https://khushi-blip.github.io/taskflow/

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Other scripts: `npm run build` (type-check + production build), `npm run preview`.

## What is implemented

1. **Scaffold** — Vite + TypeScript template, React pinned to 18
   (`react@18`, `react-dom@18`, `@types/react@18`, `@types/react-dom@18`).
2. **Components with typed props**
   - `src/components/Header.tsx` — title and open-task count
   - `src/features/tasks/TaskBoard.tsx` — owns the state, passes props down
   - `src/components/TaskList.tsx` — renders the list, shows the empty state
   - `src/components/TaskCard.tsx` — one task row
   - `src/components/AddTaskForm.tsx` — controlled form (`value` + `onChange`, `preventDefault`)
3. **Add / toggle / delete** with `useState` and immutable updates
   (copy with spread/`map`/`filter`, updater form `prev => ...`).
4. **Filter** — All / Active / Done, plus an open-task count.
   The filtered list and the count are derived during render, not stored in state.
5. **Persistence** — a custom `useLocalStorage` hook
   (`src/hooks/useLocalStorage.ts`) with the same API as `useState`.
   Tasks and the selected filter survive a refresh.
6. **Stretch** — inline title editing (Edit button or double-click;
   Enter/blur saves, Escape cancels) and an empty-state message per filter.
   Also included: "Clear done", and the browser tab title shows the open count
   (a `useEffect` syncing with the outside world).

## Concepts from Session 1 used here

- JSX rules: one root, curly braces, camelCase attributes, closed tags, capitalised components
- Props flow down and are read-only; handlers travel down, data travels up via callbacks
- Lists use `map()` with stable `key={task.id}` (never the array index)
- State lives in the closest common parent (`TaskBoard`) and flows down as props
- Effects only for outside systems (document title, localStorage, input focus)
- Custom hook rules: name starts with `use`, called at the top level

## Project structure

```
src/
  components/   Header, AddTaskForm, TaskList, TaskCard
  features/tasks/TaskBoard.tsx
  hooks/        useLocalStorage
  types/        Task, Filter
  pages/ services/ store/   (filled in later sessions)
```

## Screenshots

- `screenshots/01-task-board.png` — the board with open and done tasks
- `screenshots/02-empty-state.png` — Active filter with everything done
