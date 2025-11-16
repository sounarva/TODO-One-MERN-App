import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskItem from '../components/TaskItem';

export default function Home() {
  const { token, user } = useContext(AuthContext) || {};

  const apiBase = 'http://localhost:5000';

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [globalMsg, setGlobalMsg] = useState(null);

  // Load tasks on mount (only if logged in)
  useEffect(() => {
    if (!token) {
      setTasks([]);
      return;
    }
    const load = async () => {
      setLoading(true);
      setGlobalMsg(null);
      try {
        const res = await axios.get(`http://localhost:5000/api/tasks`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTasks(res.data || []); // backend should return array
      } catch (err) {
        console.error(err);
        setGlobalMsg(err.response?.data?.msg || 'Could not load tasks');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  // Add task handler (passed to TaskForm)
  const addTask = (task) => {
    // prepend new task
    setTasks(prev => [task, ...prev]);
  };

  // update task in list
  const updateTaskInList = (updated) => {
    setTasks(prev => prev.map(t => t._id === updated._id ? updated : t));
  };

  // remove task from list
  const removeTaskFromList = (id) => {
    setTasks(prev => prev.filter(t => t._id !== id));
  };

  return (
    <div className="home-container">
      <div className="card">
        <h2>Welcome{user ? `, ${user.name}` : ''}!</h2>
        <p className="muted">Add your tasks below. They are saved to your account.</p>

        {!token && <div className="notice">Please login or register to manage tasks.</div>}

        {token && (
          <>
            <TaskForm apiBase={apiBase} token={token} onCreated={addTask} setGlobalMsg={setGlobalMsg} />
            {globalMsg && <div className="global-msg">{globalMsg}</div>}
            {loading ? (
              <div style={{marginTop:12}}>Loading tasks...</div>
            ) : (
              <div className="task-list">
                {tasks.length === 0 ? <div className="muted">No tasks yet — add one above.</div>
                  : tasks.map(task => (
                      <TaskItem
                        key={task._id}
                        task={task}
                        apiBase={apiBase}
                        token={token}
                        onUpdated={updateTaskInList}
                        onDeleted={removeTaskFromList}
                        setGlobalMsg={setGlobalMsg}
                      />
                    ))
                }
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}