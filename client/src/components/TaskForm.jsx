import React from 'react'
import { useState } from 'react';
import axios from 'axios'

const TaskForm = ({ apiBase, token, onCreated, setGlobalMsg }) => {
    const [form, setForm] = useState({ title: '', description: '', dueDate: '' });
    const [loading, setLoading] = useState(false);
    const [msg, setMsg] = useState(null);

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMsg(null);
        setGlobalMsg(null);

        if (!form.title.trim()) {
            setMsg('Please enter a title');
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${apiBase}/api/tasks`, form, {
                headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }
            });
            const created = res.data;
            onCreated(created);
            setForm({ title: '', description: '', dueDate: '' });
            setMsg('Task added');
            // small success clear
            setTimeout(() => setMsg(null), 900);
        } catch (err) {
            console.error(err);
            const serverMsg = err.response?.data?.msg || 'Failed to add task';
            setMsg(serverMsg);
            setGlobalMsg(serverMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
                <input
                    name="title"
                    placeholder="New task title..."
                    value={form.title}
                    onChange={handleChange}
                    className="input"
                />
            </div>

            <div className="form-row small">
                <input name="dueDate" type="date" value={form.dueDate} onChange={handleChange} className="input small" />
                <input
                    name="description"
                    placeholder="Short description (optional)"
                    value={form.description}
                    onChange={handleChange}
                    className="input small"
                />
                <button className="btn" type="submit" disabled={loading}>
                    {loading ? 'Adding...' : 'Add'}
                </button>
            </div>

            {msg && <div className="form-msg">{msg}</div>}
        </form>
    );
}

export default TaskForm
