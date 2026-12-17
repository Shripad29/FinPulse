import { useEffect, useId, useRef, useState } from "react";

function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Select an option",
  className = "",
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const dropdownRef = useRef(null);
  const triggerRef = useRef(null);
  const optionRefs = useRef([]);

  const listboxId = useId();

  const selectedIndex = options.findIndex((option) => option.value === value);

  const selectedOption = options[selectedIndex];

  // Focus the active option when the dropdown opens or selection moves.
  useEffect(() => {
    if (isOpen) {
      optionRefs.current[activeIndex]?.focus();
    }
  }, [isOpen, activeIndex]);

  // Close dropdown when clicking or touching outside.
  useEffect(() => {
    function handleOutsideInteraction(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handleOutsideInteraction);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideInteraction);
    };
  }, []);

  function openDropdown() {
    setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    setIsOpen(true);

    requestAnimationFrame(() => {
      setIsVisible(true);
    });
  }

  function closeDropdown(restoreFocus = false) {
    setIsVisible(false);

    setTimeout(() => {
      setIsOpen(false);
    }, 200);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }

  function handleSelect(optionValue) {
    onChange(optionValue);
    closeDropdown(true);
  }

  function handleTriggerKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();

      if (!isOpen) {
        openDropdown();
      }
    }
  }

  function handleOptionKeyDown(event, index) {
    if (event.key === "ArrowDown") {
      event.preventDefault();

      const nextIndex = (index + 1) % options.length;

      setActiveIndex(nextIndex);
      optionRefs.current[nextIndex]?.focus();
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();

      const previousIndex = (index - 1 + options.length) % options.length;

      setActiveIndex(previousIndex);
      optionRefs.current[previousIndex]?.focus();
    }

    if (event.key === "Home") {
      event.preventDefault();

      setActiveIndex(0);
      optionRefs.current[0]?.focus();
    }

    if (event.key === "End") {
      event.preventDefault();

      const lastIndex = options.length - 1;

      setActiveIndex(lastIndex);
      optionRefs.current[lastIndex]?.focus();
    }

    if (event.key === "Escape") {
      event.preventDefault();
      closeDropdown(true);
    }
  }

  return (
    <div ref={dropdownRef} className={`relative min-w-0 ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => {
          if (isOpen) {
            closeDropdown();
          } else {
            openDropdown();
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        className="input-field flex min-h-10 w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm"
      >
        <span className="min-w-0 whitespace-nowrap">
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <span
          aria-hidden="true"
          className={`shrink-0 text-xs transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          ▼
        </span>
      </button>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={placeholder}
          className={`absolute left-0 top-full z-50 mt-2 max-h-56 w-full min-w-0 overflow-y-auto overscroll-contain rounded-lg border border-slate-200 bg-white p-1 shadow-xl dark:border-slate-700 dark:bg-slate-800 sm:max-h-60 transition-all duration-200 ease-out origin-top ${
            isVisible
              ? "translate-y-0 scale-100 opacity-100"
              : "-translate-y-1 scale-95 opacity-0"
          }`}
        >
          {options.map((option, index) => (
            <button
              key={option.value}
              ref={(element) => {
                optionRefs.current[index] = element;
              }}
              type="button"
              role="option"
              aria-selected={option.value === value}
              onClick={() => handleSelect(option.value)}
              onKeyDown={(event) => handleOptionKeyDown(event, index)}
              className={`min-h-10 w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                option.value === value
                  ? "bg-blue-600 text-white"
                  : "text-slate-700 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none dark:text-slate-200 dark:hover:bg-slate-700 dark:focus:bg-slate-700"
              }`}
            >
              <span className="block whitespace-nowrap">{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomSelect;
