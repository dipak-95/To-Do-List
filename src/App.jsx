import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [theme, setTheme] = useState('dark');

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  // Add new task
  const handleAddTask = (e) => {
    e.preventDefault();

    if (inputValue.trim() === '') {
      alert('Please enter a task!');
      return;
    }

    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      createdAt: new Date().toLocaleString('en-US')
    };

    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  // Delete task
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="app-container">
      <div className="todo-wrapper">
        {/* Header */}
        <header className="header">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
            <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <h1>📝 To-Do List</h1>
          <p>Organize all your tasks efficiently</p>
        </header>

        {/* Form */}
        <form className="todo-form" onSubmit={handleAddTask}>
          <div className="input-group">
            <input
              type="text"
              className="todo-input"
              placeholder="Enter a new task..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoFocus
            />
            <button type="submit" className="add-btn">
              ➕ Add Task
            </button>
          </div>
        </form>

        {/* Task List */}
        <div className="task-list">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">📋</div>
              <p>No tasks yet</p>
              <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Add a task from above
              </p>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="task-item">
                <div className="task-text">
                  {task.text}
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteTask(task.id)}
                  aria-label="Delete task"
                >
                  🗑️ Delete
                </button>
              </div>
            ))
          )}
        </div>

        {/* Task Counter */}
        {tasks.length > 0 && (
          <div className="task-counter">
            Total Tasks: <span>{tasks.length}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
