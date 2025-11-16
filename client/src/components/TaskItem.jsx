import React from 'react'
import { useState } from 'react';
import axios from 'axios'

const TaskItem = ({ task, apiBase, token, onUpdated, onDeleted, setGlobalMsg }) => {
    const [editing, setEditing] = useState(false);
    const [local, setLocal] = useState({ title: task.title, description: task.description || '', dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' });
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState(null);

    const toggleComplete = async () => {
        setLoading(true);
        setMsg(null);
        try {
            const res = await axios.put(`${apiBase}/api/tasks/${task._id}`, { completed: !task.completed }, {
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
            });
            onUpdated(res.data);
        } catch (err) {
            console.error(err);
            setMsg(err.response?.data?.msg || 'Could not update');
            setGlobalMsg && setGlobalMsg(err.response?.data?.msg || 'Could not update');
        } finally {
            setLoading(false);
        }
    };

    const saveEdit = async () => {
        if (!local.title.trim()) {
            setMsg('Title required');
            return;
        }
        setLoading(true);
        setMsg(null);
        try {
            const res = await axios.put(`${apiBase}/api/tasks/${task._id}`, local, {
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
            });
            onUpdated(res.data);
            setEditing(false);
        } catch (err) {
            console.error(err);
            setMsg(err.response?.data?.msg || 'Save failed');
        } finally {
            setLoading(false);
        }
    };

    const remove = async () => {
        if (!window.confirm('Delete this task?')) return;
        setLoading(true);
        try {
            await axios.delete(`${apiBase}/api/tasks/${task._id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            onDeleted(task._id);
        } catch (err) {
            console.error(err);
            setMsg(err.response?.data?.msg || 'Delete failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div className="task-left">
                <input
                    type="checkbox"
                    checked={!!task.completed}
                    onChange={toggleComplete}
                    disabled={loading}
                    title="Toggle complete"
                />
                {!editing ? (
                    <div className="task-main">
                        <div className="task-title">{task.title}</div>
                        {task.description && <div className="task-desc">{task.description}</div>}
                        {task.dueDate && <div className="task-due">Due: {task.dueDate.slice(0, 10)}</div>}
                    </div>
                ) : (
                    <div className="task-edit">
                        <input name="title" value={local.title} onChange={(e) => setLocal({ ...local, title: e.target.value })} className="input small" />
                        <input name="dueDate" type="date" value={local.dueDate} onChange={(e) => setLocal({ ...local, dueDate: e.target.value })} className="input small" />
                        <input name="description" value={local.description} onChange={(e) => setLocal({ ...local, description: e.target.value })} className="input small" />
                    </div>
                )}
            </div>

            <div className="task-actions">
                {msg && <div className="tiny-msg">{msg}</div>}
                {!editing ? (
                    <>
                        <button className="link-btn" onClick={() => setEditing(true)}>Edit</button>
                        <button className="link-btn danger" onClick={remove} disabled={loading}>Delete</button>
                    </>
                ) : (
                    <>
                        <button className="link-btn" onClick={saveEdit} disabled={loading}>Save</button>
                        <button className="link-btn" onClick={() => { setEditing(false); setLocal({ title: task.title, description: task.description || '', dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' }); }}>Cancel</button>
                    </>
                )}
            </div>
        </div>
    );
}

export default TaskItem
