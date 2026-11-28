import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search, X } from 'lucide-react';

export interface SearchableSelectProps {
  label: string;
  required?: boolean;
  options: string[];
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  allowOther?: boolean;
  otherValue?: string;
  onOtherChange?: (val: string) => void;
  otherPlaceholder?: string;
  error?: string;
  helperText?: string;
  className?: string;
}

export const SearchableSelect: React.FC<SearchableSelectProps> = ({
  label,
  required = false,
  options,
  value,
  onChange,
  placeholder = 'Select option...',
  allowOther = true,
  otherValue = '',
  onOtherChange,
  otherPlaceholder = 'Please specify custom value...',
  error,
  helperText,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen) {
      setSearchTerm('');
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  const filteredOptions = options.filter((opt) =>
    opt.toLowerCase().includes(searchTerm.toLowerCase().trim())
  );

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
  };

  const isOther = value === 'Other';

  return (
    <div className={`space-y-1.5 ${className}`} ref={containerRef}>
      <label className="block text-xs font-bold text-brand-textPrimary">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>

      {/* Main Trigger / Selector */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full text-left text-xs sm:text-sm px-3.5 py-2.5 rounded-pw-sm border bg-white flex items-center justify-between transition-colors focus:outline-none ${
            error
              ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-400'
              : isOpen
              ? 'border-brand-purple ring-1 ring-brand-purple'
              : 'border-brand-border hover:border-purple-300'
          }`}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
        >
          <span className={value ? 'text-brand-textPrimary font-medium' : 'text-slate-400'}>
            {value ? value : placeholder}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-brand-purple' : ''
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-brand-border rounded-pw-sm shadow-xl overflow-hidden animate-in fade-in duration-150">
            {/* Search Input */}
            <div className="p-2 border-b border-brand-border bg-slate-50 flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Type to filter..."
                className="w-full text-xs bg-transparent border-none focus:outline-none text-brand-textPrimary placeholder:text-slate-400"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="p-0.5 text-slate-400 hover:text-slate-600 rounded"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Options List */}
            <div className="max-h-52 overflow-y-auto py-1 divide-y divide-slate-100">
              {filteredOptions.length > 0 ? (
                filteredOptions.map((opt) => {
                  const isSelected = value === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelect(opt)}
                      className={`w-full text-left px-3.5 py-2 text-xs sm:text-sm flex items-center justify-between transition-colors ${
                        isSelected
                          ? 'bg-purple-50 text-brand-purple font-semibold'
                          : 'text-brand-textPrimary hover:bg-slate-50'
                      }`}
                    >
                      <span>{opt}</span>
                      {isSelected && <Check className="w-4 h-4 text-brand-purple flex-shrink-0" />}
                    </button>
                  );
                })
              ) : (
                <div className="px-3.5 py-4 text-center text-xs text-slate-500">
                  No matching options
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* "Other" Custom Specification Input */}
      {allowOther && isOther && (
        <div className="pt-1.5 animate-in fade-in duration-200">
          <input
            type="text"
            value={otherValue}
            onChange={(e) => onOtherChange?.(e.target.value)}
            placeholder={otherPlaceholder}
            className={`w-full text-xs sm:text-sm px-3.5 py-2 rounded-pw-sm border bg-slate-50/50 focus:bg-white focus:outline-none transition-colors ${
              error && !otherValue.trim()
                ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-400'
                : 'border-brand-border focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
            }`}
          />
        </div>
      )}

      {/* Helper text or error */}
      {error ? (
        <p className="text-[11px] text-rose-600 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-[11px] text-brand-textSecondary">{helperText}</p>
      ) : null}
    </div>
  );
};
