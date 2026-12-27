import { cn } from '../../lib/cn';

export interface DividerProps {
  className?: string;
}

export function Divider({ className }: DividerProps) {
  return <hr className={cn('border-0 border-t border-[#E2E8F0]', className)} />;
}
