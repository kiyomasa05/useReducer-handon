import { useState } from "react";
import type { FormEvent } from "react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "useState版を作る",
    completed: true,
  },
  {
    id: "task-2",
    title: "useReducerへ書き換える",
    completed: false,
  },
];

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = inputValue.trim();

    if (!title) {
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
    setInputValue("");
  }

  function handleToggleTask(targetId: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === targetId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function handleDeleteTask(targetId: string) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== targetId),
    );
  }

  return (
    <main>
      <h1>タスク管理</h1>

      <form onSubmit={handleAddTask}>
        <label htmlFor="task-title">新しいタスク</label>
        <input
          id="task-title"
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
        <button type="submit">追加</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <label>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task.id)}
              />
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                }}
              >
                {task.title}
              </span>
            </label>
            <button type="button" onClick={() => handleDeleteTask(task.id)}>
              削除
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
