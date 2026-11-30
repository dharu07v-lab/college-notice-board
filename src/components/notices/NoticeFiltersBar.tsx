import React from 'react';
import { NOTICE_CATEGORIES, NOTICE_PRIORITIES } from '../../data/sampleData';
import { NoticeCategory, NoticeFilters, NoticePriority, SortOption } from '../../types/notice';
import { BookmarkIcon, CloseIcon, PinIcon, SearchIcon } from '../common/Icons';

interface NoticeFiltersBarProps {
  filters: NoticeFilters;
  onChange: (next: NoticeFilters) => void;
  onReset: () => void;
  showSavedToggle?: boolean;
  showPinnedToggle?: boolean;
  totalMatching: number;
  totalNotices: number;
}

export const NoticeFiltersBar: React.FC<NoticeFiltersBarProps> = ({
  filters,
  onChange,
  onReset,
  showSavedToggle = false,
  showPinnedToggle = false,
  totalMatching,
  totalNotices,
}) => {
  const hasActiveFilters =
    filters.searchQuery.trim() !== '' ||
    filters.category !== 'All' ||
    filters.priority !== 'All' ||
    filters.savedOnly ||
    filters.pinnedOnly ||
    filters.sortBy !== 'newest';

  return (
    <section className="filters-panel" aria-label="Search and filter notices">
      <div className="filters-top-row">
        <div className="search-input-wrap">
          <SearchIcon size={17} className="search-icon" />
          <input
            type="search"
            value={filters.searchQuery}
            onChange={(e) => onChange({ ...filters, searchQuery: e.target.value })}
            placeholder="Search by title, keyword, department, or author..."
            aria-label="Search notices"
          />
          {filters.searchQuery && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => onChange({ ...filters, searchQuery: '' })}
              aria-label="Clear search"
            >
              <CloseIcon size={14} />
            </button>
          )}
        </div>

        <div className="filters-select-group">
          <select
            aria-label="Filter by priority"
            value={filters.priority}
            onChange={(e) =>
              onChange({
                ...filters,
                priority: e.target.value as NoticePriority | 'All',
              })
            }
          >
            <option value="All">All Priorities</option>
            {NOTICE_PRIORITIES.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort notices"
            value={filters.sortBy}
            onChange={(e) => onChange({ ...filters, sortBy: e.target.value as SortOption })}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">Highest Priority</option>
          </select>

          {showSavedToggle && (
            <button
              type="button"
              className={`toggle-filter-btn ${filters.savedOnly ? 'active' : ''}`}
              onClick={() => onChange({ ...filters, savedOnly: !filters.savedOnly })}
            >
              <BookmarkIcon size={15} filled={filters.savedOnly} />
              Saved Only
            </button>
          )}

          {showPinnedToggle && (
            <button
              type="button"
              className={`toggle-filter-btn ${filters.pinnedOnly ? 'active' : ''}`}
              onClick={() => onChange({ ...filters, pinnedOnly: !filters.pinnedOnly })}
            >
              <PinIcon size={15} filled={filters.pinnedOnly} />
              Pinned Only
            </button>
          )}
        </div>
      </div>

      <div className="category-pills-row">
        <div className="category-pills" role="tablist" aria-label="Notice categories">
          <button
            type="button"
            role="tab"
            aria-selected={filters.category === 'All'}
            className={`category-pill ${filters.category === 'All' ? 'active' : ''}`}
            onClick={() => onChange({ ...filters, category: 'All' })}
          >
            All Categories
          </button>
          {NOTICE_CATEGORIES.map((category: NoticeCategory) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={filters.category === category}
              className={`category-pill ${filters.category === category ? 'active' : ''}`}
              onClick={() => onChange({ ...filters, category })}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="filters-summary">
          <span>
            Showing <strong>{totalMatching}</strong> of {totalNotices}
          </span>
          {hasActiveFilters && (
            <button type="button" className="text-link-btn" onClick={onReset}>
              Reset filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
