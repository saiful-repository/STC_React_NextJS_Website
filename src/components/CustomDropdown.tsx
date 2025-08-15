'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { getTranslations } from '@/lib/translations';

interface Option {
  name: string;
}

interface CustomDropdownProps {
  id: string;
  label: string;
  placeholder: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  loading?: boolean;
  locale?: string;
}

export const CustomDropdown: React.FC<CustomDropdownProps> = ({
  id,
  label,
  placeholder,
  options,
  value,
  onChange,
  required = false,
  disabled = false,
  loading = false,
  locale = 'en'
}) => {
  const t = getTranslations(locale);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isMounted, setIsMounted] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const hiddenInputRef = useRef<HTMLInputElement>(null);

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Update hidden input value whenever the value prop changes
  useEffect(() => {
    if (isMounted && hiddenInputRef.current) {
      hiddenInputRef.current.value = value;
    }
  }, [value, isMounted]);

  // Close dropdown when clicking outside
  const handleClickOutside = useCallback((event: MouseEvent) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
      setIsOpen(false);
      setSearchTerm('');
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isMounted, handleClickOutside]);

  // Focus search input when dropdown opens
  useEffect(() => {
    if (isOpen && searchInputRef.current && isMounted) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen, isMounted]);

  const handleToggle = useCallback(() => {
    if (!disabled && isMounted) {
      setIsOpen(prev => !prev);
      if (!isOpen) {
        setSearchTerm('');
      }
    }
  }, [disabled, isMounted, isOpen]);

  const handleOptionClick = useCallback((option: Option) => {
    onChange(option.name);
    setIsOpen(false);
    setSearchTerm('');
  }, [onChange]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const filteredOptions = options.filter(option =>
    option.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedOption = options.find(option => option.name === value);

  // Don't render until mounted to prevent hydration issues
  if (!isMounted) {
    return (
      <div className="form-group">
        <label htmlFor={id}>{label}</label>
        <div className="custom-dropdown">
          <div className="dropdown-header">
            <span className="selected-text">{placeholder}</span>
            <i className="fas fa-chevron-down"></i>
          </div>
          <input 
            type="hidden" 
            id={id} 
            ref={hiddenInputRef}
            value={value} 
            required={required} 
          />
        </div>
        <div className="invalid-feedback">Please select your {label.toLowerCase()}</div>
      </div>
    );
  }

  return (
    <div className="form-group">
      <label htmlFor={id}>{label}</label>
      <div className="custom-dropdown" ref={dropdownRef}>
        <div 
          className={`dropdown-header ${isOpen ? 'active' : ''} ${disabled ? 'disabled' : ''}`}
          id={`${id}Header`}
          onClick={handleToggle}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '0.375rem 0.75rem',
            fontSize: '1rem',
            fontWeight: 400,
            lineHeight: 1.5,
            color: '#212529',
            backgroundColor: disabled ? '#e9ecef' : '#fff',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderColor: isOpen ? '#86b7fe' : '#ced4da',
            borderRadius: '0.375rem',
            cursor: disabled ? 'not-allowed' : 'pointer',
            minHeight: '45px',
            transition: 'border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out',
            opacity: disabled ? 0.65 : 1,
            ...(isOpen && {
              boxShadow: '0 0 0 0.25rem rgba(13, 110, 253, 0.25)',
            }),
          }}
        >
          <span className="selected-text">
            {selectedOption ? selectedOption.name : placeholder}
          </span>
          <i className="fas fa-chevron-down"></i>
        </div>
        
        {isOpen && (
          <div 
            className="dropdown-content"
            id={`${id}Dropdown`}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: 'white',
              border: '1px solid #ced4da',
              borderTop: 'none',
              borderRadius: '0 0 0.375rem 0.375rem',
              boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
              zIndex: 1000,
              maxHeight: '300px',
              overflow: 'hidden',
            }}
          >
            <div 
              className="search-container"
              style={{
                position: 'relative',
                padding: '10px',
                borderBottom: '1px solid #dee2e6',
              }}
            >
              <input
                type="text"
                className="search-input"
                id={`${id}Search`}
                placeholder={`Search ${label.toLowerCase()}...`}
                value={searchTerm}
                onChange={handleSearchChange}
                ref={searchInputRef}
                style={{
                  width: '100%',
                  padding: '8px 35px 8px 12px',
                  border: '1px solid #ced4da',
                  borderRadius: '0.25rem',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
              <i 
                className="fas fa-search search-icon"
                style={{
                  position: 'absolute',
                  right: '15px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#6c757d',
                  fontSize: '14px',
                }}
              ></i>
            </div>
            
            <div 
              className="options-container"
              id={`${id}Options`}
              style={{
                maxHeight: '250px',
                overflowY: 'auto',
              }}
            >
              {loading ? (
                <div 
                  className="loading-option"
                  style={{
                    padding: '15px',
                    textAlign: 'center',
                    color: '#6c757d',
                  }}
                >
                  <i 
                    className="fas fa-spinner fa-spin"
                    style={{ marginRight: '8px' }}
                  ></i>
                  {t.loading}
                </div>
              ) : filteredOptions.length > 0 ? (
                filteredOptions.map((option, index) => (
                  <div
                    key={index}
                    className="dropdown-option"
                    onClick={() => handleOptionClick(option)}
                    style={{
                      padding: '10px 15px',
                      cursor: 'pointer',
                      transition: 'background-color 0.15s ease-in-out',
                      borderBottom: '1px solid #f8f9fa',
                      color: '#000',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#f8f9fa';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    {option.name}
                  </div>
                ))
              ) : (
                <div 
                  className="no-results"
                  style={{
                    padding: '15px',
                    textAlign: 'center',
                    color: '#6c757d',
                    fontStyle: 'italic',
                  }}
                >
                  {t.noContentAvailable}
                </div>
              )}
            </div>
          </div>
        )}
        
        <input 
          type="hidden" 
          id={id} 
          ref={hiddenInputRef}
          value={value} 
          required={required} 
        />
      </div>
      <div className="invalid-feedback">{t.pleaseSelectCity}</div>
    </div>
  );
}; 