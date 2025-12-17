import { ArrowDownUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ToggleProps {
  onClick: () => void;
  isAnimating: boolean;
}

export function Toggle({ onClick, isAnimating }: ToggleProps) {
  return (
    <div className="flex items-center justify-center -my-3 z-10">
      <button
        onClick={onClick}
        className={cn(
          'p-2.5 rounded-full bg-background border border-border hover:bg-muted transition-colors',
          isAnimating && 'rotate-180 transition-transform duration-200',
        )}
      >
        <ArrowDownUp className="w-4 h-4 text-muted-foreground" />
      </button>
    </div>
  );
}

