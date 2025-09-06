// src/App.jsx
import { useLocalStorage } from './hooks/useLocalStorage';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

function AppContent() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const { toggleTheme } = useTheme();

  const addTask = (text) => {
    setTasks([...tasks, { id: Date.now(), text, timeSpent: 0 }]);
  };

  const updateTask = (id, updatedText) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, text: updatedText } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Task Manager</h1>
        <button onClick={toggleTheme} className="px-4 py-2 bg-indigo-500 text-white rounded">Toggle Theme</button>
      </div>
      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} updateTask={updateTask} deleteTask={deleteTask} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
