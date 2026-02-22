// ===== localStorage Utility Module =====
// Handles all browser localStorage operations for task persistence

const STORAGE_KEY = 'smart_task_dashboard_tasks';

/**
 * Load tasks from localStorage
 * Returns an array of task objects, or empty array if none found
 */
export const loadTasks = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return [];
        const parsed = JSON.parse(data);
        // Validate that parsed data is actually an array
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        return [];
    }
};

/**
 * Save tasks array to localStorage
 * @param {Array} tasks - Array of task objects to persist
 */
export const saveTasks = (tasks) => {
    try {
        if (!Array.isArray(tasks)) {
            console.error('saveTasks: expected an array, got:', typeof tasks);
            return;
        }
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
    }
};

/**
 * Generate a unique ID for new tasks
 * Combines timestamp + random string for uniqueness
 */
export const generateId = () => {
    return Date.now().toString(36) + '-' + Math.random().toString(36).substring(2, 11);
};
