// Solution: First refactor - Critical errors

// Define proper types

type Blockchain = "Osmosis" | "Ethereum" | "Arbitrum" | "Zilliqa" | "Neo";

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain; // FIXED: Added missing property
}

interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

interface BoxProps {
  // Placeholder for BoxProps - would be imported from your UI library
  className?: string;
  children?: React.ReactNode;
}

// FIXED: Removed empty Props interface, use BoxProps directly
const WalletPage: React.FC<BoxProps> = (props) => {
  const { ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  // FIXED: Proper typing instead of 'any'
  const getPriority = (blockchain: Blockchain): number => {
    switch (blockchain) {
      case "Osmosis":
        return 100;
      case "Ethereum":
        return 50;
      case "Arbitrum":
        return 30;
      case "Zilliqa":
        return 20;
      case "Neo":
        return 20;
      default:
        return -99;
    }
  };

  // FIXED: Removed 'prices' from dependencies (not used in this computation)
  // FIXED: Corrected filter logic to exclude non-positive amounts
  // FIXED: Fixed undefined variable (lhsPriority -> balancePriority)
  // FIXED: Proper sort comparator that returns 0 for equal values
  const sortedBalances = useMemo(() => {
    return balances
      .filter((balance: WalletBalance) => {
        const balancePriority = getPriority(balance.blockchain);
        // Keep only balances with positive amounts and valid blockchains
        return balancePriority > -99 && balance.amount > 0;
      })
      .sort((lhs: WalletBalance, rhs: WalletBalance) => {
        const leftPriority = getPriority(lhs.blockchain);
        const rightPriority = getPriority(rhs.blockchain);
        return rightPriority - leftPriority; // Descending order
      });
  }, [balances]);

  // FIXED: Removed unused formattedBalances variable
  // FIXED: Map directly to rows, formatting inline
  // FIXED: Use unique key instead of index
  // FIXED: Use sortedBalances with proper typing
  const rows = useMemo(() => {
    return sortedBalances.map((balance: WalletBalance) => {
      const formattedAmount = balance.amount.toFixed();
      const usdValue = prices[balance.currency] * balance.amount;

      return (
        <WalletRow
          className={classes.row}
          key={balance.currency} // Use unique identifier instead of index
          amount={balance.amount}
          usdValue={usdValue}
          formattedAmount={formattedAmount}
        />
      );
    });
  }, [sortedBalances, prices]); // FIXED: Added prices as dependency since it's used

  return <div {...rest}>{rows}</div>;
};

// Solution: Further optimizations
// This version minimizes getPriority calls by computing priority once per balance

const WalletPageOptimized: React.FC<BoxProps> = (props) => {
  const { ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  // Using a map for O(1) lookup instead of switch statement
  const PRIORITY_MAP: Record<string, number> = {
    Osmosis: 100,
    Ethereum: 50,
    Arbitrum: 30,
    Zilliqa: 20,
    Neo: 20,
  };

  const getPriority = (blockchain: string): number => {
    return PRIORITY_MAP[blockchain] ?? -99;
  };

  // Combine filter, sort, and map operations with priority computed only once
  const rows = useMemo(() => {
    // Pre-compute priorities to avoid redundant calls during sorting
    const balancesWithPriority = balances.map((balance: WalletBalance) => ({
      balance,
      priority: getPriority(balance.blockchain),
    }));

    return balancesWithPriority
      .filter(({ balance, priority }) => priority > -99 && balance.amount > 0)
      .sort((a, b) => b.priority - a.priority)
      .map(({ balance }) => {
        const usdValue = prices[balance.currency] * balance.amount;

        return (
          <WalletRow
            className={classes.row}
            key={balance.currency}
            amount={balance.amount}
            usdValue={usdValue}
            formattedAmount={balance.amount.toFixed()}
          />
        );
      });
  }, [balances, prices]);

  return <div {...rest}>{rows}</div>;
};

// Mock components and hooks
const WalletRow: React.FC<{
  className: string;
  key: string;
  amount: number;
  usdValue: number;
  formattedAmount: string;
}> = (props) => <div>{/* Implementation */}</div>;

const useWalletBalances = (): WalletBalance[] => {
  // Mock implementation
  return [];
};

const usePrices = (): Record<string, number> => {
  // Mock implementation
  return {};
};

const classes = {
  row: "wallet-row",
};

export default WalletPage;