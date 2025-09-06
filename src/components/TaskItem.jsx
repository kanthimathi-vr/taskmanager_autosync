// src/components/TaskItem.jsx
import { useEffect, useState } from 'react';

export default function TaskItem({ task, updateTask, deleteTask }) {
  const [timer, setTimer] = useState(task.timeSpent || 0);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval); // cleanup on unmount
  }, []);

  useEffect(() => {
    updateTask(task.id, text);
  }, [text]);

  const formatTime = (s) => `${Math.floor(s / 60)}m ${s % 60}s`;

  return (
    <div className="flex justify-between items-center border p-2 rounded">
      {editing ? (
        <input
          className="flex-1 mr-2 p-1 border"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={() => setEditing(false)}
        />
      ) : (
        <span onClick={() => setEditing(true)} className="flex-1 cursor-pointer">{task.text}</span>
      )}
      <div className="text-sm text-gray-500 mr-4">{formatTime(timer)}</div>
      <button onClick={() => deleteTask(task.id)} className="text-red-500">✕</button>
    </div>
  );
}
