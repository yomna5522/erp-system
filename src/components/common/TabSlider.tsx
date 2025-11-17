import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface TabSliderProps {
  children: React.ReactNode;
  className?: string;
}

export const TabSlider = ({ children, className = "" }: TabSliderProps) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScrollButtons = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  useEffect(() => {
    checkScrollButtons();
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", checkScrollButtons);
      window.addEventListener("resize", checkScrollButtons);
      return () => {
        container.removeEventListener("scroll", checkScrollButtons);
        window.removeEventListener("resize", checkScrollButtons);
      };
    }
  }, []);

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -200,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 200,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className={`relative ${className}`}>
      {showLeftArrow && (
        <button
          onClick={scrollLeft}
          className="absolute left-0 top-0 bottom-0 z-10 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 px-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center shadow-sm"
          aria-label="Scroll left"
        >
          <ChevronLeft
            size={20}
            className="text-gray-600 dark:text-gray-400"
          />
        </button>
      )}
      <div
        ref={scrollContainerRef}
        className="flex space-x-8 overflow-x-auto px-6 scrollbar-hide"
        onScroll={checkScrollButtons}
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <style>{`
          .scrollbar-hide::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
        {children}
      </div>
      {showRightArrow && (
        <button
          onClick={scrollRight}
          className="absolute right-0 top-0 bottom-0 z-10 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 px-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors flex items-center justify-center shadow-sm"
          aria-label="Scroll right"
        >
          <ChevronRight
            size={20}
            className="text-gray-600 dark:text-gray-400"
          />
        </button>
      )}
    </div>
  );
};

