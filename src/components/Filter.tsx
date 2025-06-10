// // Filter.tsx
// import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
// import { createPortal } from 'react-dom';
// import { icon } from './Icon';

// // Add forwardRef to the component
// // eslint-disable-next-line react/display-name
// const FilterComponent = forwardRef(
//   (
//     {
//       title = 'Filter',
//       onApplyFilter,
//       onClearAll,
//       filterConfig = [],
//       buttonText = 'Add Filter',
//       buttonIcon: ButtonIcon = icon.filterPlus,
//       buttonClassName = '',
//       renderTrigger,
//       modalTitle,
//       activeFilters = {}, // Add activeFilters prop
//     },
//     ref
//   ) => {
//     const [filters, setFilters] = useState(activeFilters); // Initialize with activeFilters
//     const [isOpen, setIsOpen] = useState(false);

//     // Sync filters with activeFilters when modal opens
//     useEffect(() => {
//       if (isOpen) {
//         setFilters(activeFilters);
//       }
//     }, [isOpen, activeFilters]);

//     // Expose methods to the parent via ref
//     useImperativeHandle(ref, () => ({
//       resetFilters: () => {
//         setFilters({});
//       },
//       resetSingleFilter: (key) => {
//         setFilters((prev) => {
//           const newFilters = { ...prev };
//           delete newFilters[key]; // Remove the filter key entirely
//           return newFilters;
//         });
//       },
//     }));

//     // Close modal on Escape key
//     useEffect(() => {
//       const handleEscape = (event) => {
//         if (event.key === 'Escape' && isOpen) {
//           setIsOpen(false);
//         }
//       };

//       document.addEventListener('keydown', handleEscape);
//       return () => document.removeEventListener('keydown', handleEscape);
//     }, [isOpen]);

//     // Prevent body scroll when modal is open
//     useEffect(() => {
//       if (isOpen) {
//         document.body.style.overflow = 'hidden';
//       } else {
//         document.body.style.overflow = 'unset';
//       }

//       return () => {
//         document.body.style.overflow = 'unset';
//       };
//     }, [isOpen]);

//     const handleDropdownChange = (filterKey, value) => {
//       setFilters((prev) => ({
//         ...prev,
//         [filterKey]: value,
//       }));
//     };

//     const handleSearch = () => {
//       onApplyFilter?.(filters);
//       setIsOpen(false);
//     };

//     const handleClear = () => {
//       setFilters({});
//       onClearAll?.();
//     };

//     const openFilter = () => {
//       setIsOpen(true);
//     };

//     const closeFilter = () => {
//       setIsOpen(false);
//     };

//     const handleBackdropClick = (e) => {
//       if (e.target === e.currentTarget) {
//         closeFilter();
//       }
//     };

//     const NumberFilter = ({ keyName, label, defaultValue, filters, setFilters }) => {
//       const inputRef = useRef(null);
//       const [localValue, setLocalValue] = useState('');
//       const [isFocused, setIsFocused] = useState(false);

//       // Initialize and sync with external filter value
//       useEffect(() => {
//         if (!isFocused) {
//           const filterValue = filters[keyName] ?? defaultValue;
//           setLocalValue(filterValue === undefined ? '' : filterValue.toString());
//         }
//       }, [filters, keyName, defaultValue, isFocused]);

//       const handleNumberChange = (value) => {
//         const parsedValue = value === '' ? '' : parseInt(value, 10);
//         if (value === '' || !isNaN(parsedValue)) {
//           setFilters((prev) => ({
//             ...prev,
//             [keyName]: parsedValue,
//           }));
//         }
//       };

//       return (
//         <div className="flex items-center justify-between mb-2 border-[#E5E7EB] border pl-5 pr-3 py-2 rounded-lg ">
//           <div className="flex items-center space-x-3">
//             <label className="text-gray-700 text-sm font-medium">{label}</label>
//           </div>
//           <div className="flex items-center">
//             <input
//               ref={inputRef}
//               type="number"
//               value={localValue}
//               onChange={(e) => {
//                 const value = e.target.value;
//                 // Allow empty string or digits only
//                 if (/^\d*$/.test(value)) {
//                   setLocalValue(value);
//                 }
//               }}
//               onFocus={() => {
//                 setIsFocused(true);
//                 inputRef.current?.select();
//               }}
//               onBlur={() => {
//                 setIsFocused(false);
//                 const parsed = parseInt(localValue, 10);
//                 const finalValue = isNaN(parsed) ? defaultValue : parsed;
//                 handleNumberChange(finalValue);
//               }}
//               onKeyDown={(e) => {
//                 if (e.key === 'Enter') {
//                   const parsed = parseInt(localValue, 10);
//                   const finalValue = isNaN(parsed) ? defaultValue : parsed;
//                   handleNumberChange(finalValue);
//                   inputRef.current?.blur();
//                 }
//               }}
//               className="w-16 text-center border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//               min="0"
//               step="1"
//             />
//             <div className="flex flex-col ml-1">
//               <button
//                 type="button"
//                 onClick={() => {
//                   const current = parseInt(localValue, 10) || 0;
//                   const newValue = current + 1;
//                   setLocalValue(newValue.toString());
//                   handleNumberChange(newValue);
//                   inputRef.current?.focus();
//                 }}
//                 className="p-0.5 hover:bg-gray-100 rounded"
//               >
//                 <icon.chevronUp className="w-3 h-3 text-gray-400" />
//               </button>
//               <button
//                 type="button"
//                 onClick={() => {
//                   const current = parseInt(localValue, 10) || 0;
//                   const newValue = Math.max(0, current - 1);
//                   setLocalValue(newValue.toString());
//                   handleNumberChange(newValue);
//                   inputRef.current?.focus();
//                 }}
//                 className="p-0.5 hover:bg-gray-100 rounded"
//               >
//                 <icon.chevronDown className="w-3 h-3 text-gray-400" />
//               </button>
//             </div>
//           </div>
//         </div>
//       );
//     };

//     const DropdownMenu = ({ isOpen, options, selectedValue, onChange, anchorRef }) => {
//       if (!isOpen || !anchorRef.current) return null;

//       const rect = anchorRef.current.getBoundingClientRect();

//       return createPortal(
//         <div
//           className="absolute z-50 bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-auto"
//           style={{
//             top: `${rect.bottom + window.scrollY}px`,
//             left: `${rect.left + window.scrollX}px`,
//             minWidth: `${rect.width}px`,
//           }}
//         >
//           <ul className="py-1 text-sm text-gray-700">
//             {options.map((option) => (
//               <li key={option.value}>
//                 <button
//                   type="button"
//                   className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
//                     option.value === selectedValue ? 'bg-blue-50 text-blue-600' : ''
//                   }`}
//                   onClick={() => {
//                     onChange(option.value);
//                   }}
//                 >
//                   {option.label}
//                 </button>
//               </li>
//             ))}
//           </ul>
//         </div>,
//         document.body
//       );
//     };

//     const FilterDropdown = ({ label, options, selectedValue, onChange }) => {
//       const [isOpen, setIsOpen] = useState(false);
//       const buttonRef = useRef(null);

//       return (
//         <div className="relative inline-block text-left w-full" ref={buttonRef}>
//           {/* Styled Button */}
//           <button
//             type="button"
//             onClick={() => setIsOpen(!isOpen)}
//             className="flex items-center justify-between w-fit rounded gap-3 px-3 py-1 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
//           >
//             <span className="text-left truncate">
//               {selectedValue ? options.find((opt) => opt.value === selectedValue)?.label : label}
//             </span>
//             <icon.chevronDown className={`${isOpen ? 'rotate-180' : ''}`} />
//           </button>

//           {/* Portal Dropdown Menu */}
//           <DropdownMenu
//             isOpen={isOpen}
//             options={options}
//             selectedValue={selectedValue}
//             onChange={onChange}
//             anchorRef={buttonRef}
//           />
//         </div>
//       );
//     };

//     const renderFilter = (config) => {
//       const { key, label, type, options, defaultValue } = config;
//       const currentValue = filters[key] ?? defaultValue;

//       switch (type) {
//         case 'dropdown':
//           return (
//             <div
//               key={key}
//               className="flex items-center justify-between mb-2 border-[#E5E7EB] border pl-5 pr-3 py-2 rounded-lg"
//             >
//               <div className="flex items-center space-x-3">
//                 <label htmlFor={`${key}-checkbox`} className="text-gray-700 text-sm font-medium">
//                   {label}
//                 </label>
//               </div>

//               <div className="relative flex flex-row items-center">
//                 <FilterDropdown
//                   label={label}
//                   options={options}
//                   selectedValue={currentValue || defaultValue}
//                   onChange={(value) => handleDropdownChange(key, value)}
//                 />
//               </div>
//             </div>
//           );
//         case 'number':
//           return (
//             <NumberFilter
//               key={key}
//               keyName={key}
//               label={label}
//               defaultValue={defaultValue}
//               filters={filters}
//               setFilters={setFilters}
//             />
//           );
//         default:
//           return null;
//       }
//     };

//     const DefaultButton = () => (
//       <button
//         onClick={openFilter}
//         className={`text-[#6B7280] bg-white px-4 py-2 flex flex-row items-center justify-center w-fit gap-1 border border-[#E5E7EB] rounded-lg hover:bg-gray-50 transition-colors ${buttonClassName}`}
//         title="Filter"
//         aria-label="Filter"
//       >
//         <ButtonIcon className="w-4 h-4" />
//         <p className="text-sm font-medium">{buttonText}</p>
//       </button>
//     );

//     return (
//       <>
//         {renderTrigger ? renderTrigger(openFilter) : <DefaultButton />}
//         {isOpen && (
//           <div
//             className="fixed inset-0 modalBackgroundColor flex items-center justify-center z-50 p-4 overflow-auto"
//             onClick={handleBackdropClick}
//           >
//             <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-hidden">
//               <div className="flex items-center justify-between p-6 border-b border-gray-200">
//                 <h3 className="text-xl font-semibold text-gray-900">{modalTitle || title}</h3>
//                 <div className="flex items-center gap-4">
//                   <button
//                     onClick={handleClear}
//                     className="text-red-500 text-sm font-medium hover:text-red-600 transition-colors"
//                   >
//                     Clear All
//                   </button>
//                   <button
//                     onClick={closeFilter}
//                     className="text-gray-400 hover:text-gray-600 transition-colors"
//                   >
//                     <icon.closeSign className="w-6 h-6" />
//                   </button>
//                 </div>
//               </div>
//               <div className="p-6 max-h-[60vh] overflow-y-auto">
//                 <div className="space-y-1">
//                   {filterConfig.map((config) => renderFilter(config))}
//                 </div>
//               </div>
//               <div className="p-6 border-t border-gray-200">
//                 <div className="flex gap-3">
//                   <button
//                     onClick={closeFilter}
//                     className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm py-3 px-4 rounded-lg transition-colors"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={handleSearch}
//                     className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-sm py-3 px-4 rounded-lg transition-colors"
//                   >
//                     Apply Filters
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </>
//     );
//   }
// );

// export default FilterComponent;

// Filter.tsx
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { icon } from './Icon';

// Type Definitions
interface FilterOption {
  value: string | number;
  label: string;
}

interface FilterConfig {
  key: string;
  label: string;
  type: 'dropdown' | 'number';
  options?: FilterOption[];
  defaultValue?: string | number;
}

interface FilterProps {
  title?: string;
  onApplyFilter?: (filters: Record<string, unknown>) => void;
  onClearAll?: () => void;
  filterConfig?: FilterConfig[];
  buttonText?: string;
  buttonIcon?: React.ComponentType<{ className?: string }>;
  buttonClassName?: string;
  renderTrigger?: (openFilter: () => void) => React.ReactNode;
  modalTitle?: string;
  activeFilters?: Record<string, unknown>;
}

interface FilterHandle {
  resetFilters: () => void;
  resetSingleFilter: (key: string) => void;
}

interface DropdownMenuProps {
  isOpen: boolean;
  options: FilterOption[];
  selectedValue: string | number;
  onChange: (value: string | number) => void;
  anchorRef: React.RefObject<HTMLDivElement>;
}

interface NumberFilterProps {
  keyName: string;
  label: string;
  defaultValue?: number;
  filters: Record<string, unknown>;
  setFilters: React.Dispatch<React.SetStateAction<Record<string, unknown>>>;
}

interface FilterDropdownProps {
  label: string;
  options: FilterOption[];
  selectedValue: string | number;
  onChange: (value: string | number) => void;
}

// Main Component
const FilterComponent = forwardRef<FilterHandle, FilterProps>(
  (
    {
      title = 'Filter',
      onApplyFilter,
      onClearAll,
      filterConfig = [],
      buttonText = 'Add Filter',
      buttonIcon: ButtonIcon = icon.filterPlus,
      buttonClassName = '',
      renderTrigger,
      modalTitle,
      activeFilters = {},
    },
    ref
  ) => {
    const [filters, setFilters] = useState<Record<string, unknown>>(activeFilters);
    const [isOpen, setIsOpen] = useState(false);

    // Sync filters with activeFilters when modal opens
    useEffect(() => {
      if (isOpen) {
        setFilters(activeFilters);
      }
    }, [isOpen, activeFilters]);

    // Expose methods to the parent via ref
    useImperativeHandle(ref, () => ({
      resetFilters: () => {
        setFilters({});
      },
      resetSingleFilter: (key: string) => {
        setFilters((prev) => {
          const newFilters = { ...prev };
          delete newFilters[key];
          return newFilters;
        });
      },
    }));

    // Close modal on Escape key
    useEffect(() => {
      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape' && isOpen) {
          setIsOpen(false);
        }
      };

      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen]);

    // Prevent body scroll when modal is open
    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = 'unset';
      }

      return () => {
        document.body.style.overflow = 'unset';
      };
    }, [isOpen]);

    const handleDropdownChange = (filterKey: string, value: string | number) => {
      setFilters((prev) => ({
        ...prev,
        [filterKey]: value,
      }));
    };

    const handleSearch = () => {
      onApplyFilter?.(filters);
      setIsOpen(false);
    };

    const handleClear = () => {
      setFilters({});
      onClearAll?.();
    };

    const openFilter = () => {
      setIsOpen(true);
    };

    const closeFilter = () => {
      setIsOpen(false);
    };

    const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) {
        closeFilter();
      }
    };

    const NumberFilter: React.FC<NumberFilterProps> = ({
      keyName,
      label,
      defaultValue,
      filters,
      setFilters,
    }) => {
      const inputRef = useRef<HTMLInputElement>(null);
      const [localValue, setLocalValue] = useState('');
      const [isFocused, setIsFocused] = useState(false);

      useEffect(() => {
        if (!isFocused) {
          const filterValue = filters[keyName] ?? defaultValue;
          setLocalValue(filterValue === undefined ? '' : filterValue.toString());
        }
      }, [filters, keyName, defaultValue, isFocused]);

      const handleNumberChange = (value: string | number) => {
        const parsedValue = value === '' ? '' : parseInt(value as string, 10);
        if (value === '' || !isNaN(parsedValue as number)) {
          setFilters((prev) => ({
            ...prev,
            [keyName]: parsedValue,
          }));
        }
      };

      return (
        <div className="flex items-center justify-between mb-2 border-[#E5E7EB] border pl-5 pr-3 py-2 rounded-lg">
          <div className="flex items-center space-x-3">
            <label className="text-gray-700 text-sm font-medium">{label}</label>
          </div>
          <div className="flex items-center">
            <input
              ref={inputRef}
              type="number"
              value={localValue}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d*$/.test(value)) {
                  setLocalValue(value);
                }
              }}
              onFocus={() => {
                setIsFocused(true);
                inputRef.current?.select();
              }}
              onBlur={() => {
                setIsFocused(false);
                const parsed = parseInt(localValue, 10);
                const finalValue = isNaN(parsed) ? defaultValue : parsed;
                handleNumberChange(finalValue === undefined ? '' : finalValue);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const parsed = parseInt(localValue, 10);
                  const finalValue = isNaN(parsed) ? defaultValue : parsed;
                  handleNumberChange(finalValue === undefined ? '' : finalValue);
                  inputRef.current?.blur();
                }
              }}
              className="w-16 text-center border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              min="0"
              step="1"
            />
            <div className="flex flex-col ml-1">
              <button
                type="button"
                onClick={() => {
                  const current = parseInt(localValue, 10) || 0;
                  const newValue = current + 1;
                  setLocalValue(newValue.toString());
                  handleNumberChange(newValue);
                  inputRef.current?.focus();
                }}
                className="p-0.5 hover:bg-gray-100 rounded"
              >
                <icon.chevronUp className="w-3 h-3 text-gray-400" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const current = parseInt(localValue, 10) || 0;
                  const newValue = Math.max(0, current - 1);
                  setLocalValue(newValue.toString());
                  handleNumberChange(newValue);
                  inputRef.current?.focus();
                }}
                className="p-0.5 hover:bg-gray-100 rounded"
              >
                <icon.chevronDown className="w-3 h-3 text-gray-400" />
              </button>
            </div>
          </div>
        </div>
      );
    };

    const DropdownMenu: React.FC<DropdownMenuProps> = ({
      isOpen,
      options,
      selectedValue,
      onChange,
      anchorRef,
    }) => {
      if (!isOpen || !anchorRef.current) return null;

      const rect = anchorRef.current.getBoundingClientRect();

      return createPortal(
        <div
          className="absolute z-50 bg-white rounded-lg shadow-lg border border-gray-200 max-h-60 overflow-auto"
          style={{
            top: `${rect.bottom + window.scrollY}px`,
            left: `${rect.left + window.scrollX}px`,
            minWidth: `${rect.width}px`,
          }}
        >
          <ul className="py-1 text-sm text-gray-700">
            {options.map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
                    option.value === selectedValue ? 'bg-blue-50 text-blue-600' : ''
                  }`}
                  onClick={() => {
                    onChange(option.value);
                  }}
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        </div>,
        document.body
      );
    };

    const FilterDropdown: React.FC<FilterDropdownProps> = ({
      label,
      options,
      selectedValue,
      onChange,
    }) => {
      const [isOpen, setIsOpen] = useState(false);
      const buttonRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

      return (
        <div className="relative inline-block text-left w-full" ref={buttonRef}>
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center justify-between w-fit rounded gap-3 px-3 py-1 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <span className="text-left truncate">
              {selectedValue ? options.find((opt) => opt.value === selectedValue)?.label : label}
            </span>
            <icon.chevronDown className={`${isOpen ? 'rotate-180' : ''}`} />
          </button>

          <DropdownMenu
            isOpen={isOpen}
            options={options}
            selectedValue={selectedValue}
            onChange={onChange}
            anchorRef={buttonRef}
          />
        </div>
      );
    };

    const renderFilter = (config: FilterConfig) => {
      const { key, label, type, options = [], defaultValue } = config;
      const currentValue = filters[key] ?? defaultValue;

      switch (type) {
        case 'dropdown':
          return (
            <div
              key={key}
              className="flex items-center justify-between mb-2 border-[#E5E7EB] border pl-5 pr-3 py-2 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <label htmlFor={`${key}-checkbox`} className="text-gray-700 text-sm font-medium">
                  {label}
                </label>
              </div>

              <div className="relative flex flex-row items-center">
                <FilterDropdown
                  label={label}
                  options={options}
                  selectedValue={
                    typeof currentValue === 'string' || typeof currentValue === 'number'
                      ? currentValue
                      : typeof defaultValue === 'string' || typeof defaultValue === 'number'
                        ? defaultValue
                        : ''
                  }
                  onChange={(value) => handleDropdownChange(key, value)}
                />
              </div>
            </div>
          );
        case 'number':
          return (
            <NumberFilter
              key={key}
              keyName={key}
              label={label}
              defaultValue={defaultValue as number | undefined}
              filters={filters}
              setFilters={setFilters}
            />
          );
        default:
          return null;
      }
    };

    const DefaultButton = () => (
      <button
        onClick={openFilter}
        className={`text-[#6B7280] bg-white px-4 py-2 flex flex-row items-center justify-center w-fit gap-1 border border-[#E5E7EB] rounded-lg hover:bg-gray-50 transition-colors ${buttonClassName}`}
        title="Filter"
        aria-label="Filter"
      >
        <ButtonIcon className="w-4 h-4" />
        <p className="text-sm font-medium">{buttonText}</p>
      </button>
    );

    return (
      <>
        {renderTrigger ? renderTrigger(openFilter) : <DefaultButton />}
        {isOpen && (
          <div
            className="fixed inset-0 modalBackgroundColor flex items-center justify-center z-50 p-4 overflow-auto"
            onClick={handleBackdropClick}
          >
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-hidden">
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900">{modalTitle || title}</h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleClear}
                    className="text-red-500 text-sm font-medium hover:text-red-600 transition-colors"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={closeFilter}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <icon.closeSign className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="p-6 max-h-[60vh] overflow-y-auto">
                <div className="space-y-1">
                  {filterConfig.map((config) => renderFilter(config))}
                </div>
              </div>
              <div className="p-6 border-t border-gray-200">
                <div className="flex gap-3">
                  <button
                    onClick={closeFilter}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm py-3 px-4 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSearch}
                    className="flex-1 bg-blue-500 hover:bg-blue-600 text-white text-sm py-3 px-4 rounded-lg transition-colors"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }
);

FilterComponent.displayName = 'FilterComponent';

export default FilterComponent;
