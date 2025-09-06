// src/components/TaskList.jsx
import TaskItem from './TaskItem';

export default function TaskList({ tasks, updateTask, deleteTask }) {
  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}
