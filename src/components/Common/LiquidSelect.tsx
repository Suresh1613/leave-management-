import { useEffect, useRef, useState } from "react";

interface LiquidSelectProps<T extends string> {
  id: string;
  value: T | "";
  options: readonly T[];
  placeholder: string;
  onChange: (value: T) => void;
}

/** A keyboard-friendly custom select so its menu can share the glass control layer. */
const LiquidSelect = <T extends string>({ id, value, options, placeholder, onChange }: LiquidSelectProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnOutsidePress = (event: MouseEvent) => {
      if (!selectRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsidePress);
    return () => document.removeEventListener("mousedown", closeOnOutsidePress);
  }, []);

  const selectOption = (option: T) => {
    onChange(option);
    setIsOpen(false);
  };

  return (
    <div ref={selectRef} className={`liquid-select${isOpen ? " is-open" : ""}`}>
      <button
        id={id}
        type="button"
        className="liquid-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-options`}
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setIsOpen(false);
          if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsOpen(true);
          }
        }}
      >
        <span>{value || placeholder}</span>
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {isOpen && (
        <div id={`${id}-options`} className="liquid-select-menu" role="listbox" aria-labelledby={id}>
          {options.map((option) => (
            <button
              key={option}
              type="button"
              role="option"
              aria-selected={value === option}
              className={`liquid-select-option${value === option ? " is-selected" : ""}`}
              onClick={() => selectOption(option)}
            >
              <span>{option}</span>
              {value === option && <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 12 4.2 4.2L19 6.5" /></svg>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LiquidSelect;
