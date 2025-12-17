import { TokenWithIcon } from '@/types/token';
import { Selector } from './Selector';

interface InputProps {
  label: string;
  amount: string;
  onAmountChange: (value: string) => void;
  selectedToken: TokenWithIcon | null;
  onTokenSelect: (token: TokenWithIcon) => void;
  tokens: TokenWithIcon[];
  otherToken?: TokenWithIcon | null;
  isOutput?: boolean;
  usdValue?: string;
  onBlur?: () => void;
}

export function Input({
  label,
  amount,
  onAmountChange,
  selectedToken,
  onTokenSelect,
  tokens,
  otherToken,
  isOutput = false,
  usdValue,
  onBlur,
}: InputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*\.?\d*$/.test(value)) {
      onAmountChange(value);
    }
  };

  return (
    <div className="swap-card p-4 space-y-2">
      <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{label}</span>
      <div className="flex items-center gap-3">
        <input
          type="text"
          inputMode="decimal"
          placeholder="0"
          value={amount}
          onChange={handleChange}
          onBlur={onBlur}
          readOnly={isOutput}
          className={`swap-input ${isOutput ? 'text-muted-foreground' : ''}`}
        />
        <Selector
          selectedToken={selectedToken}
          tokens={tokens}
          onSelect={onTokenSelect}
          otherToken={otherToken}
          label={label}
        />
      </div>
      {usdValue && amount && parseFloat(amount) > 0 && (
        <p className="text-xs text-muted-foreground">≈ ${usdValue}</p>
      )}
    </div>
  );
}

