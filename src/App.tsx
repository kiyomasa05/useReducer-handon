import { useReducer, useState } from "react";
import type { SubmitEvent } from "react";
import "./App.css";

type Task = {
  id: string;
  title: string;
  isCompleted: boolean;
};

type TaskAction =
  | {
      type: "ADD_TASK";
      payload: { task: Task };
    }
  | {
      type: "TOGGLE_TASK";
      payload: { id: string };
    }
  | {
      type: "DELETE_TASK";
      payload: { id: string };
    };

const initialTasks: Task[] = [
  {
    id: "task-1",
    title: "useState版を作る",
    isCompleted: true,
  },
  {
    id: "task-2",
    title: "useReducerへ書き換える",
    isCompleted: false,
  },
];

function assertNever(value: never): never {
  throw new Error(`未定義のactionです: ${JSON.stringify(value)}`);
}

function tasksReducer(tasks: Task[], action: TaskAction): Task[] {
  switch (action.type) {
    case "ADD_TASK": {
      return [...tasks, action.payload.task];
    }

    case "TOGGLE_TASK": {
      return tasks.map((task) =>
        task.id === action.payload.id
          ? { ...task, isCompleted: !task.isCompleted }
          : task,
      );
    }

    case "DELETE_TASK": {
      return tasks.filter((task) => task.id !== action.payload.id);
    }

    default: {
      return assertNever(action);
    }
  }
}

export default function App() {
  const [inputValue, setInputValue] = useState("");
  // useReducer(更新関数,初期値)
  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);

  function handleAddTask(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = inputValue.trim();

    if (!title) {
      return;
    }

    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      isCompleted: false,
    };

    // newTaskを追加して欲しいという指示
    dispatch({
      type: "ADD_TASK",
      payload: { task: newTask },
    });
    setInputValue("");
  }

  function handleToggleTask(targetId: string) {
    // taskをtoggleさせるという指示
    dispatch({
      type: "TOGGLE_TASK",
      payload: { id: targetId },
    });
  }

  function handleDeleteTask(targetId: string) {
    // taskをdeleteするという指示
    dispatch({
      type: "DELETE_TASK",
      payload: { id: targetId },
    });
  }

  const remainingCount = tasks.filter((task) => !task.isCompleted).length;
  const completedCount = tasks.length - remainingCount;

  return (
    <main className="app-shell">
      <section className="task-card" aria-labelledby="task-heading">
        <header className="task-header">
          <div>
            <p className="eyebrow">REDUCER PRACTICE</p>
            <h1 id="task-heading">今日のタスク</h1>
            <p className="task-lead">今日やることを、一つずつ。</p>
          </div>

          <div
            className="task-summary"
            aria-label={`未完了 ${remainingCount}件`}
          >
            <strong>{remainingCount}</strong>
            <span>残り</span>
          </div>
        </header>

        <form className="task-form" onSubmit={handleAddTask}>
          <label className="sr-only" htmlFor="task-title">
            新しいタスク
          </label>
          <input
            className="task-input"
            id="task-title"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="例：useReducerのactionを整理する"
          />
          <button className="add-button" type="submit">
            追加する
          </button>
        </form>

        <div className="list-heading">
          <h2>タスク一覧</h2>
          <span>{tasks.length} tasks</span>
        </div>

        {tasks.length > 0 ? (
          <ul className="task-list">
            {tasks.map((task) => (
              <li
                className={`task-item ${task.isCompleted ? "is-completed" : ""}`}
                key={task.id}
              >
                <label className="task-main">
                  <input
                    className="task-checkbox"
                    type="checkbox"
                    checked={task.isCompleted}
                    onChange={() => handleToggleTask(task.id)}
                  />
                  <span className="task-title">{task.title}</span>
                </label>
                <button
                  className="delete-button"
                  type="button"
                  onClick={() => handleDeleteTask(task.id)}
                  aria-label={`${task.title}を削除`}
                >
                  削除
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">
            タスクはありません。新しく追加してみましょう。
          </p>
        )}

        <footer className="task-footer">
          <span>
            <i className="status-dot" aria-hidden="true" />
            完了 {completedCount}件
          </span>
          <span>全 {tasks.length}件</span>
        </footer>
      </section>
    </main>
  );
}
