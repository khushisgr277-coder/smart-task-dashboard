const FilterPanel = ({
    filterStatus,
    setFilterStatus,
    filterPriority,
    setFilterPriority,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    totalFiltered,
    totalTasks,
    hasActiveFilters,
    onClearFilters,
}) => {
    return (
        <div className="filter-card" id="filter-panel">
            <h2>Filter &amp; Sorting</h2>

            {/* Search */}
            <div className="search-group">
                <label className="filter-group-label">Search</label>
                <div className="search-wrapper">
                    <svg className="search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        id="search-input"
                        aria-label="Search tasks"
                    />
                </div>
            </div>

            {/* Filter by Status */}
            <div className="filter-group">
                <label className="filter-group-label" htmlFor="filter-status">Filter By Status</label>
                <select
                    className="filter-select"
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    id="filter-status"
                >
                    <option value="all">All Status</option>
                    <option value="todo">To Do</option>
                    <option value="inprogress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>

            {/* Filter by Priority */}
            <div className="filter-group">
                <label className="filter-group-label" htmlFor="filter-priority">Filter By Priority</label>
                <select
                    className="filter-select"
                    value={filterPriority}
                    onChange={(e) => setFilterPriority(e.target.value)}
                    id="filter-priority"
                >
                    <option value="all">All Priority</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
            </div>

            {/* Sort By */}
            <div className="filter-group">
                <label className="filter-group-label" htmlFor="sort-by">Sort By</label>
                <select
                    className="filter-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    id="sort-by"
                >
                    <option value="dueDate">Due Date</option>
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="priority">Priority</option>
                </select>
            </div>

            {/* Results */}
            <div className="filter-results">
                Showing <span>{totalFiltered}</span> of <span>{totalTasks}</span> task{totalTasks !== 1 ? 's' : ''}
                {hasActiveFilters && (
                    <button className="btn-clear-filters" onClick={onClearFilters} id="clear-filters-btn">
                        ✕ Clear Filters
                    </button>
                )}
            </div>
        </div>
    );
};

export default FilterPanel;
