import { useState, useEffect } from 'react';

const TaskForm = ({ onSubmit, onCancel, initialData }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('high');
    const [dueDate, setDueDate] = useState('');
    const [errors, setErrors] = useState({});

    // When editing, populate form fields
    useEffect(() => {
        if (initialData) {
            setTitle(initialData.title || '');
            setDescription(initialData.description || '');
            setPriority(initialData.priority || 'high');
            setDueDate(initialData.dueDate || '');
        } else {
            setTitle('');
            setDescription('');
            setPriority('high');
            setDueDate('');
        }
        setErrors({});
    }, [initialData]);

    const validate = () => {
        const newErrors = {};
        if (!title.trim()) {
            newErrors.title = 'Task title is required';
        } else if (title.trim().length < 3) {
            newErrors.title = 'Title must be at least 3 characters';
        }
        if (!description.trim()) {
            newErrors.description = 'Description is required';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validate()) return;

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            priority,
            dueDate: dueDate || null,
        });

        // Reset form after adding (not editing)
        if (!initialData) {
            setTitle('');
            setDescription('');
            setPriority('high');
            setDueDate('');
            setErrors({});
        }
    };

    const isEditing = !!initialData;

    return (
        <div className="task-form-card" id="task-form-section">
            <h2>{isEditing ? 'Edit Task' : 'Add New Task'}</h2>
            <form onSubmit={handleSubmit} id="task-form">
                <div className="form-group">
                    <label className="form-label" htmlFor="task-title">Task Title</label>
                    <input
                        type="text"
                        className="form-input"
                        id="task-title"
                        placeholder="Enter task title..."
                        value={title}
                        onChange={(e) => {
                            setTitle(e.target.value);
                            if (errors.title) setErrors((p) => ({ ...p, title: '' }));
                        }}
                    />
                    {errors.title && <p className="form-error">{errors.title}</p>}
                </div>

                <div className="form-group">
                    <label className="form-label" htmlFor="task-description">Description</label>
                    <textarea
                        className="form-textarea"
                        id="task-description"
                        placeholder="Describe your task..."
                        value={description}
                        onChange={(e) => {
                            setDescription(e.target.value);
                            if (errors.description) setErrors((p) => ({ ...p, description: '' }));
                        }}
                        rows={3}
                    />
                    {errors.description && <p className="form-error">{errors.description}</p>}
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label" htmlFor="task-priority">Priority</label>
                        <select
                            className="form-select"
                            id="task-priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="high">High</option>
                            <option value="medium">Medium</option>
                            <option value="low">Low</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="task-due-date">Due Date</label>
                        <input
                            type="date"
                            className="form-input"
                            id="task-due-date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn btn-primary" id="submit-task-btn">
                        {isEditing ? 'Update Task' : 'Add Task'}
                    </button>
                    {isEditing && (
                        <button type="button" className="btn btn-secondary" onClick={onCancel} id="cancel-form-btn">
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default TaskForm;
