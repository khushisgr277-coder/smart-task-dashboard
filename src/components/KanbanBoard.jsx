import TaskCard from './TaskCard';

const COLUMNS = [
    { key: 'todo', label: 'To Do' },
    { key: 'inprogress', label: 'In Progress' },
    { key: 'completed', label: 'Completed' },
];

const KanbanBoard = ({ groupedTasks, onStatusChange, onEdit, onDelete }) => {
    return (
        <div className="kanban-board" id="kanban-board">
            {COLUMNS.map((col) => {
                const tasks = groupedTasks[col.key] || [];
                return (
                    <div className={`kanban-column ${col.key}`} key={col.key} id={`column-${col.key}`}>
                        <div className="kanban-column-header">
                            {col.label}
                            <span className="kanban-column-count">({tasks.length})</span>
                        </div>
                        <div className="kanban-column-body">
                            {tasks.length === 0 ? (
                                <div className="kanban-empty">No tasks here</div>
                            ) : (
                                tasks.map((task, index) => (
                                    <TaskCard
                                        key={task.id}
                                        task={task}
                                        columnStatus={col.key}
                                        onStatusChange={onStatusChange}
                                        onEdit={onEdit}
                                        onDelete={onDelete}
                                        style={{ animationDelay: `${index * 0.05}s` }}
                                    />
                                ))
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default KanbanBoard;
