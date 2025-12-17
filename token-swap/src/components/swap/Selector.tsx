import { useState, useMemo } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { TokenWithIcon } from '@/types/token';
import { Icon } from './Icon';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';

interface SelectorProps {
  selectedToken: TokenWithIcon | null;
  tokens: TokenWithIcon[];
  onSelect: (token: TokenWithIcon) => void;
  otherToken?: TokenWithIcon | null;
  label: string;
}

export function Selector({
  selectedToken,
  tokens,
  onSelect,
  otherToken,
  label,
}: SelectorProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filteredTokens = useMemo(() => {
    const query = search.toLowerCase().trim();
    return tokens.filter(
      (token) =>
        token.currency.toLowerCase().includes(query) &&
        token.currency !== otherToken?.currency,
    );
  }, [tokens, search, otherToken]);

  const handleSelect = (token: TokenWithIcon) => {
    onSelect(token);
    setOpen(false);
    setSearch('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="token-button">
          {selectedToken ? (
            <>
              <Icon
                src={selectedToken.iconUrl}
                alt={selectedToken.currency}
                size="sm"
              />
              <span className="font-medium">{selectedToken.currency}</span>
            </>
          ) : (
            <span className="text-muted-foreground">Select</span>
          )}
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        </button>
      </DialogTrigger>
      <DialogContent className="bg-card border-border max-w-sm">
        <DialogHeader>
          <DialogTitle>Select {label} Token</DialogTitle>
        </DialogHeader>
        <div className="relative mt-2">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tokens..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-secondary border-border"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <ScrollArea className="h-72 mt-2">
          <div className="space-y-0.5">
            {filteredTokens.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No tokens found
              </p>
            ) : (
              filteredTokens.map((token) => (
                <button
                  key={token.currency}
                  onClick={() => handleSelect(token)}
                  className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-muted transition-colors"
                >
                  <Icon src={token.iconUrl} alt={token.currency} />
                  <div className="flex-1 text-left">
                    <p className="font-medium">{token.currency}</p>
                    <p className="text-sm text-muted-foreground">
                      ${token.price.toLocaleString(undefined, { maximumFractionDigits: 4 })}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

