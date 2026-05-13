import { useContext } from "react";
import { LotteriesSortingContext } from "../contexts/LotteriesSortingContext";

export const useLotteriesSortingContext = () => {
  const context = useContext(LotteriesSortingContext);

  if (context === undefined) {
    throw new Error(
      'useLotteriesSortingContext must be used within a LotteriesSortingContextProvider',
    );
  }

  return context;
};