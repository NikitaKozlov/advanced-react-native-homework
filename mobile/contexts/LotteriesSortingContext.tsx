import { createContext, DispatchWithoutAction, useReducer } from "react";

export enum LotteryListSortingOptions {
  Ascending,
  Descending,
}

interface LotteriesSortingContextValue {
  selectedSorting: LotteryListSortingOptions;
  switchSorting: DispatchWithoutAction;
}

const sortingReducer = (state: LotteryListSortingOptions) => {
  return state === LotteryListSortingOptions.Ascending
    ? LotteryListSortingOptions.Descending
    : LotteryListSortingOptions.Ascending;
};

export const LotteriesSortingContext = createContext<
  LotteriesSortingContextValue | undefined
>(undefined);


interface LotteriesSortingContextProviderProps {
  children: React.ReactNode;
}

export const LotteriesSortingContextProvider = ({
  children,
}: LotteriesSortingContextProviderProps) => {
  const [selectedSorting, switchSorting] = useReducer(
    sortingReducer,
    LotteryListSortingOptions.Ascending,
  );

  const value: LotteriesSortingContextValue = {
    selectedSorting,
    switchSorting,
  };

  return (
    <LotteriesSortingContext.Provider value={value}>
      {children}
    </LotteriesSortingContext.Provider>
  );
};