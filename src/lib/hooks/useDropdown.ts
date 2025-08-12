import { useRef, useCallback } from 'react';

export const useDropdown = () => {
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const handleMenuItemHover = useCallback((dropdownKey: string, itemIndex: number) => {
    const dropdown = dropdownRefs.current[dropdownKey];
    if (!dropdown) return;

    const menuItems = dropdown.querySelectorAll('.menu-item');
    const menuLists = dropdown.querySelectorAll('.menu-list');

    // Remove active class from all menu items and menu lists
    menuItems.forEach(item => item.classList.remove('active'));
    menuLists.forEach(list => list.classList.remove('active'));

    // Add active class to current menu item and corresponding menu list
    if (menuItems[itemIndex]) {
      menuItems[itemIndex].classList.add('active');
    }
    if (menuLists[itemIndex]) {
      menuLists[itemIndex].classList.add('active');
    }
  }, []);

  const handleDropdownMouseLeave = useCallback((dropdownKey: string) => {
    const dropdown = dropdownRefs.current[dropdownKey];
    if (!dropdown) return;

    const menuItems = dropdown.querySelectorAll('.menu-item');
    const menuLists = dropdown.querySelectorAll('.menu-list');

    // Reset to first item
    menuItems.forEach(item => item.classList.remove('active'));
    menuLists.forEach(list => list.classList.remove('active'));

    if (menuItems[0]) menuItems[0].classList.add('active');
    if (menuLists[0]) menuLists[0].classList.add('active');
  }, []);

  const setDropdownRef = useCallback((key: string) => (el: HTMLDivElement | null) => {
    dropdownRefs.current[key] = el;
  }, []);

  return {
    handleMenuItemHover,
    handleDropdownMouseLeave,
    setDropdownRef,
  };
}; 