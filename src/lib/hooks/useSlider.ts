'use client';

import { useState, useCallback } from 'react';

interface SliderState {
  currentSlide: number;
  previousSlide: number | null;
  nextSlide: number | null;
}

export const useSlider = (totalSlides: number) => {
  const [state, setState] = useState<SliderState>({
    currentSlide: 0,
    previousSlide: null,
    nextSlide: totalSlides > 1 ? 1 : null,
  });

  const updateSlide = useCallback((slideIndex: number) => {
    const prevIndex = slideIndex === 0 ? totalSlides - 1 : slideIndex - 1;
    const nextIndex = slideIndex === totalSlides - 1 ? 0 : slideIndex + 1;
    
    setState({
      currentSlide: slideIndex,
      previousSlide: prevIndex,
      nextSlide: nextIndex,
    });
  }, [totalSlides]);

  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < totalSlides) {
      updateSlide(index);
    }
  }, [totalSlides, updateSlide]);

  const nextSlideHandler = useCallback(() => {
    const nextIndex = state.currentSlide === totalSlides - 1 ? 0 : state.currentSlide + 1;
    updateSlide(nextIndex);
  }, [state.currentSlide, totalSlides, updateSlide]);

  const prevSlideHandler = useCallback(() => {
    const prevIndex = state.currentSlide === 0 ? totalSlides - 1 : state.currentSlide - 1;
    updateSlide(prevIndex);
  }, [state.currentSlide, totalSlides, updateSlide]);

  return {
    ...state,
    goToSlide,
    nextSlide: nextSlideHandler,
    prevSlide: prevSlideHandler,
    updateSlide,
  };
};