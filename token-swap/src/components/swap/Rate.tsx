import { RefreshCw } from 'lucide-react';
import { TokenWithIcon } from '@/types/token';

interface RateProps {
  fromToken: TokenWithIcon | null;
  toToken: TokenWithIcon | null;
  rate: string;
  isLoading: boolean;
}

export function Rate({ fromToken, toToken, rate, isLoading }: RateProps) {
  if (!fromToken || !toToken) return null;

  return (
    <div className="flex items-center justify-between px-1 py-2 text-sm text-muted-foreground">
      <div className="flex items-center gap-2">
        <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
        <span>Rate</span>
      </div>
      <span>
        1 {fromToken.currency} = {rate} {toToken.currency}
      </span>
    </div>
  );
}

