import { useMemo } from 'react';

const STATUS_LABELS = {
    todo: 'To Do',
    inprogress: 'In Progress',
    completed: 'Completed',
};

const TaskCard = ({ task, columnStatus, onStatusChange, onEdit, onDelete, style }) => {
    const formatDate = (dateStr) => {
        if (!dateStr) return null;
        return dateStr; // Show as YYYY-MM-DD like in the reference
    };

    const isOverdue = useMemo(() => {
        if (!task.dueDate || task.status === 'completed') return false;
        const dueDate = new Date(task.dueDate + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return dueDate < today;
    }, [task.dueDate, task.status]);

    // Get available status transitions
    const getStatusButtons = () => {
        const buttons = [];
        if (task.status !== 'todo') {
            buttons.push({ status: 'todo', label: 'To Do', className: 'to-todo' });
        }
        if (task.status !== 'inprogress') {
            buttons.push({ status: 'inprogress', label: 'In Progress', className: 'to-progress' });
        }
        if (task.status !== 'completed') {
            buttons.push({ status: 'completed', label: 'Completed', className: 'to-completed' });
        }
        return buttons;
    };

    return (
        <div
            className={`task-card ${task.status === 'completed' ? 'completed-task' : ''}`}
            style={style}
            id={`task-${task.id}`}
        >
            {/* Title + Status Badge */}
            <div className="task-card-title">
                <span className="task-card-title-text">{task.title}</span>
                {(task.status === 'inprogress' || task.status === 'completed') && (
                    <span className={`task-status-badge ${task.status}`}>
                        {STATUS_LABELS[task.status]}
                    </span>
                )}
            </div>

            {/* Description */}
            {task.description && (
                <p className="task-card-description">{task.description}</p>
            )}

            {/* Priority */}
            <div className="task-card-info">
                Priority: <span className={`priority-text ${task.priority}`}>
                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
            </div>

            {/* Due Date */}
            {task.dueDate && (
                <div className={`task-card-date ${isOverdue ? 'overdue' : ''}`}>
                    Due: {formatDate(task.dueDate)}
                    {isOverdue && ' (Overdue!)'}
                </div>
            )}

            {/* Move to status buttons */}
            <div className="status-change-row">
                {getStatusButtons().map((btn) => (
                    <button
                        key={btn.status}
                        className={`status-change-btn ${btn.className}`}
                        onClick={() => onStatusChange(task.id, btn.status)}
                        title={`Move to ${btn.label}`}
                    >
                        → {btn.label}
                    </button>
                ))}
            </div>

            {/* Footer: Edit / Delete */}
            <div className="task-card-footer">
                <div></div>
                <div className="task-card-actions">
                    <button
                        className="btn-edit"
                        onClick={() => onEdit(task)}
                        title="Edit task"
                        aria-label="Edit task"
                    >
                        Edit
                    </button>
                    <button
                        className="btn-delete"
                        onClick={() => onDelete(task)}
                        title="Delete task"
                        aria-label="Delete task"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskCard;
