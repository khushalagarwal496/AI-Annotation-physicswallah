import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ChevronDown, Check, Search, X, Award, HelpCircle } from 'lucide-react';

export interface ExamCategory {
  category: string;
  exams: string[];
}

export const EXAM_CATEGORIES: ExamCategory[] = [
  {
    category: 'Engineering',
    exams: [
      'JEE Main',
      'JEE Advanced',
      'BITSAT',
      'VITEEE',
      'SRMJEEE',
      'COMEDK UGET',
      'MHT CET',
      'WBJEE'
    ]
  },
  {
    category: 'Medical & Allied Sciences',
    exams: [
      'NEET UG',
      'INI-CET',
      'NEET PG'
    ]
  },
  {
    category: 'General Graduation & Central Universities',
    exams: [
      'CUET UG',
      'IPMAT'
    ]
  },
  {
    category: 'Law',
    exams: [
      'CLAT',
      'AILET',
      'SLAT'
    ]
  },
  {
    category: 'Defence',
    exams: [
      'NDA',
      'TES'
    ]
  },
  {
    category: 'Design, Architecture & Fashion',
    exams: [
      'NATA',
      'NID DAT',
      'NIFT Entrance Exam',
      'UCEED'
    ]
  },
  {
    category: 'Agriculture & Research',
    exams: [
      'ICAR AIEEA',
      'IAT (IISER Aptitude Test)',
      'NEST'
    ]
  },
  {
    category: 'Management & Post-Graduation',
    exams: [
      'CAT',
      'GATE',
      'UPSC CSE',
      'SSC CGL'
    ]
  }
];

export const SPECIAL_EXAM_OPTIONS = {
  NOT_SPECIFIC: 'Not Exam Specific',
  OTHER: 'Other / Not Listed'
};

export interface TargetExamSelectProps {
  label?: string;
  value: string;
  onChange: (val: string) => void;
  customExamValue?: string;
  onCustomExamChange?: (val: string) => void;
  error?: string;
  helperText?: string;
  required?: boolean;
  className?: string;
}

export const TargetExamSelect: React.FC<TargetExamSelectProps> = ({
  label = 'Target Exam',
  value,
  onChange,
  customExamValue = '',
  onCustomExamChange,
  error,
  helperText,
  required = false,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (isOpen) {
      setSearchTerm('');
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
    }
  }, [isOpen]);

  // Filter categories and options based on search query
  const filteredData = useMemo(() => {
    const query = searchTerm.toLowerCase().trim();
    if (!query) {
      return {
        categories: EXAM_CATEGORIES,
        includeNotSpecific: true,
        includeOther: true
      };
    }

    const matchedCategories: ExamCategory[] = [];
    for (const cat of EXAM_CATEGORIES) {
      const categoryMatches = cat.category.toLowerCase().includes(query);
      const matchingExams = cat.exams.filter(
        (exam) => exam.toLowerCase().includes(query) || categoryMatches
      );

      if (matchingExams.length > 0) {
        matchedCategories.push({
          category: cat.category,
          exams: matchingExams
        });
      }
    }

    const includeNotSpecific =
      SPECIAL_EXAM_OPTIONS.NOT_SPECIFIC.toLowerCase().includes(query) ||
      'school regular general boards'.includes(query);

    const includeOther =
      SPECIAL_EXAM_OPTIONS.OTHER.toLowerCase().includes(query) ||
      'custom not listed'.includes(query);

    return {
      categories: matchedCategories,
      includeNotSpecific,
      includeOther
    };
  }, [searchTerm]);

  const handleSelect = (selectedExam: string) => {
    onChange(selectedExam);
    setIsOpen(false);
  };

  const isOther = value === SPECIAL_EXAM_OPTIONS.OTHER;

  // Find category for current value to show a helpful badge
  const currentCategory = useMemo(() => {
    if (!value || value === SPECIAL_EXAM_OPTIONS.NOT_SPECIFIC || value === SPECIAL_EXAM_OPTIONS.OTHER) {
      return null;
    }
    for (const cat of EXAM_CATEGORIES) {
      if (cat.exams.includes(value)) {
        return cat.category;
      }
    }
    return null;
  }, [value]);

  return (
    <div className={`space-y-1.5 ${className}`} ref={containerRef}>
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-brand-textPrimary flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-brand-purple" />
          <span>{label}</span>
          {required && <span className="text-rose-500">*</span>}
        </label>
        {currentCategory && (
          <span className="text-[10px] text-brand-purple bg-purple-50 px-1.5 py-0.5 rounded font-medium">
            {currentCategory}
          </span>
        )}
      </div>

      {/* Dropdown Trigger */}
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
          <span className={value ? 'text-brand-textPrimary font-medium truncate pr-2' : 'text-slate-400'}>
            {value
              ? isOther && customExamValue.trim()
                ? `Other: ${customExamValue.trim()}`
                : value
              : 'Select target exam or curriculum...'}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
              isOpen ? 'rotate-180 text-brand-purple' : ''
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-brand-border rounded-pw-sm shadow-xl overflow-hidden animate-in fade-in duration-150">
            {/* Search Box */}
            <div className="p-2 border-b border-brand-border bg-slate-50 flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search exams (e.g. JEE, NEET, GATE, CLAT, CAT)..."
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

            {/* Options List with Categories */}
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 py-1">
              {/* Option: Not Exam Specific */}
              {filteredData.includeNotSpecific && (
                <div className="p-1">
                  <button
                    type="button"
                    onClick={() => handleSelect(SPECIAL_EXAM_OPTIONS.NOT_SPECIFIC)}
                    className={`w-full text-left px-3 py-2 rounded text-xs sm:text-sm flex items-center justify-between transition-colors ${
                      value === SPECIAL_EXAM_OPTIONS.NOT_SPECIFIC
                        ? 'bg-purple-50 text-brand-purple font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <span className="font-medium">{SPECIAL_EXAM_OPTIONS.NOT_SPECIFIC}</span>
                      <p className="text-[11px] text-slate-400">Regular school teaching & foundational board concepts</p>
                    </div>
                    {value === SPECIAL_EXAM_OPTIONS.NOT_SPECIFIC && (
                      <Check className="w-4 h-4 text-brand-purple flex-shrink-0" />
                    )}
                  </button>
                </div>
              )}

              {/* Grouped Categories */}
              {filteredData.categories.map((catGroup) => (
                <div key={catGroup.category} className="py-1">
                  <div className="px-3.5 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-slate-50/70 border-y border-slate-100 flex items-center justify-between">
                    <span>{catGroup.category}</span>
                    <span className="text-[10px] text-slate-400 font-normal">
                      {catGroup.exams.length} exams
                    </span>
                  </div>
                  <div className="p-1 space-y-0.5">
                    {catGroup.exams.map((exam) => {
                      const isSelected = value === exam;
                      return (
                        <button
                          key={exam}
                          type="button"
                          onClick={() => handleSelect(exam)}
                          className={`w-full text-left px-3 py-1.5 rounded text-xs sm:text-sm flex items-center justify-between transition-colors ${
                            isSelected
                              ? 'bg-purple-50 text-brand-purple font-semibold'
                              : 'text-brand-textPrimary hover:bg-slate-50'
                          }`}
                        >
                          <span>{exam}</span>
                          {isSelected && (
                            <Check className="w-4 h-4 text-brand-purple flex-shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Option: Other / Not Listed */}
              {filteredData.includeOther && (
                <div className="p-1">
                  <button
                    type="button"
                    onClick={() => handleSelect(SPECIAL_EXAM_OPTIONS.OTHER)}
                    className={`w-full text-left px-3 py-2 rounded text-xs sm:text-sm flex items-center justify-between transition-colors ${
                      value === SPECIAL_EXAM_OPTIONS.OTHER
                        ? 'bg-purple-50 text-brand-purple font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <div>
                      <span className="font-medium">{SPECIAL_EXAM_OPTIONS.OTHER}</span>
                      <p className="text-[11px] text-slate-400">Specify an unlisted state entrance exam or competition</p>
                    </div>
                    {value === SPECIAL_EXAM_OPTIONS.OTHER && (
                      <Check className="w-4 h-4 text-brand-purple flex-shrink-0" />
                    )}
                  </button>
                </div>
              )}

              {/* Empty Search State */}
              {filteredData.categories.length === 0 &&
                !filteredData.includeNotSpecific &&
                !filteredData.includeOther && (
                  <div className="px-4 py-6 text-center text-xs text-slate-500 space-y-2">
                    <p>No exams matching "{searchTerm}"</p>
                    <button
                      type="button"
                      onClick={() => handleSelect(SPECIAL_EXAM_OPTIONS.OTHER)}
                      className="text-brand-purple font-bold hover:underline block mx-auto text-xs"
                    >
                      Use "Other / Not Listed" to enter custom exam
                    </button>
                  </div>
                )}
            </div>
          </div>
        )}
      </div>

      {/* Custom Exam Text Input when "Other / Not Listed" is selected */}
      {isOther && (
        <div className="pt-1.5 animate-in fade-in duration-200">
          <input
            type="text"
            value={customExamValue}
            onChange={(e) => onCustomExamChange?.(e.target.value)}
            placeholder="Enter custom exam name (e.g. KVPY, State Board CET, NTSE)..."
            className={`w-full text-xs sm:text-sm px-3.5 py-2 rounded-pw-sm border bg-slate-50/50 focus:bg-white focus:outline-none transition-colors ${
              error && !customExamValue.trim()
                ? 'border-rose-400 focus:border-rose-500 focus:ring-1 focus:ring-rose-400'
                : 'border-brand-border focus:border-brand-purple focus:ring-1 focus:ring-brand-purple'
            }`}
          />
        </div>
      )}

      {/* Error or Helper text */}
      {error ? (
        <p className="text-[11px] text-rose-600 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-[11px] text-brand-textSecondary">{helperText}</p>
      ) : null}
    </div>
  );
};
