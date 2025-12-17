import { useState, useMemo, useCallback, useRef } from 'react';
import { Loader2 } from 'lucide-react';
import { PRICE_UPDATE_INTERVAL, useTokenPrices } from '@/hooks/useTokenPrices';
import { TokenWithIcon, SwapState } from '@/types/token';
import { Input } from './Input';
import { Toggle } from './Toggle';
import { Rate } from './Rate';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function Form() {
  const { data: tokens, isLoading, error, refetch } = useTokenPrices();
  const { toast } = useToast();
  const [isSwapping, setIsSwapping] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const refetchTimeoutRef = useRef<NodeJS.Timeout>();

  const [swapState, setSwapState] = useState<SwapState>({
    fromToken: null,
    toToken: null,
    fromAmount: '',
    toAmount: '',
  });

  const { exchangeRate, toAmount, fromUsdValue, toUsdValue } = useMemo(() => {
    const { fromToken, toToken, fromAmount } = swapState;

    if (!fromToken || !toToken) {
      return { exchangeRate: '0', toAmount: '', fromUsdValue: '', toUsdValue: '' };
    }

    const rate = fromToken.price / toToken.price;
    const inputAmount = parseFloat(fromAmount) || 0;
    const outputAmount = inputAmount * rate;

    const fromUsd = (inputAmount * fromToken.price).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    const toUsd = (outputAmount * toToken.price).toLocaleString(undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });

    return {
      exchangeRate: rate.toLocaleString(undefined, { maximumFractionDigits: 6 }),
      toAmount: inputAmount > 0 ? outputAmount.toLocaleString(undefined, { maximumFractionDigits: 8 }) : '',
      fromUsdValue: fromUsd,
      toUsdValue: toUsd,
    };
  }, [swapState]);

  const handleFromAmountChange = useCallback((value: string) => {
    setSwapState((prev) => ({ ...prev, fromAmount: value }));
  }, []);

  const handleFromTokenSelect = useCallback((token: TokenWithIcon) => {
    setSwapState((prev) => ({ ...prev, fromToken: token }));
  }, []);

  const handleToTokenSelect = useCallback((token: TokenWithIcon) => {
    setSwapState((prev) => ({ ...prev, toToken: token }));
  }, []);

  const handleSwapTokens = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      setSwapState((prev) => ({
        fromToken: prev.toToken,
        toToken: prev.fromToken,
        fromAmount: prev.toAmount ? prev.toAmount.replace(/,/g, '') : '',
        toAmount: '',
      }));
      setIsAnimating(false);
    }, 150);
  }, []);

  const handleInputBlur = useCallback(() => {
    if (refetchTimeoutRef.current) {
      clearTimeout(refetchTimeoutRef.current);
    }
    refetchTimeoutRef.current = setTimeout(() => {
      refetch();
    }, 250);
  }, [refetch]);

  const handleSwap = async () => {
    if (!swapState.fromToken || !swapState.toToken || !swapState.fromAmount) {
      return;
    }

    setIsSwapping(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    toast({
      title: 'Swap Successful',
      description: `Swapped ${swapState.fromAmount} ${swapState.fromToken.currency} for ${toAmount} ${swapState.toToken.currency}`,
    });

    setSwapState((prev) => ({ ...prev, fromAmount: '', toAmount: '' }));
    setIsSwapping(false);
  };

  const validationError = useMemo(() => {
    if (!swapState.fromToken) return 'Select source token';
    if (!swapState.toToken) return 'Select target token';
    if (!swapState.fromAmount || parseFloat(swapState.fromAmount) === 0) return 'Enter amount';
    if (parseFloat(swapState.fromAmount) < 0) return 'Invalid amount';
    return null;
  }, [swapState]);

  if (error) {
    return (
      <div className="swap-card p-6 text-center">
        <p className="text-destructive">Failed to load prices</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="swap-card p-4 space-y-1 bg-slate-600">
        <h2 className="text-lg font-semibold px-1 pb-3">Swap</h2>

        <Input
          label="From"
          amount={swapState.fromAmount}
          onAmountChange={handleFromAmountChange}
          selectedToken={swapState.fromToken}
          onTokenSelect={handleFromTokenSelect}
          tokens={tokens || []}
          otherToken={swapState.toToken}
          usdValue={fromUsdValue}
          onBlur={handleInputBlur}
        />

        <Toggle onClick={handleSwapTokens} isAnimating={isAnimating} />

        <Input
          label="To"
          amount={toAmount}
          onAmountChange={() => { }}
          selectedToken={swapState.toToken}
          onTokenSelect={handleToTokenSelect}
          tokens={tokens || []}
          otherToken={swapState.fromToken}
          isOutput
          usdValue={toUsdValue}
        />

        <Rate
          fromToken={swapState.fromToken}
          toToken={swapState.toToken}
          rate={exchangeRate}
          isLoading={isLoading}
        />

        <Button
          onClick={handleSwap}
          disabled={!!validationError || isSwapping || isLoading}
          className="w-full h-12 font-medium rounded-xl"
        >
          {isSwapping ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Swapping...
            </>
          ) : isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Loading...
            </>
          ) : (
            validationError || 'Swap'
          )}
        </Button>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-4">
        Prices refresh every {PRICE_UPDATE_INTERVAL / 1000}s
      </p>
    </div>
  );
}

