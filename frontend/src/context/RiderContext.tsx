import type { Rider } from "../types/Rider";
import type { ReactNode } from "react";

import { createContext, useContext } from "react";

import { useData } from "../hooks/useData";
import { getRiders } from "../services/api";


// ------------------------------------------------------------
// define what the context will contain
interface RiderContextValue {
  riders: Rider[],
  riderLookup: Map<number, Rider>
}

interface RiderProviderProps {
  children: ReactNode
}


// ------------------------------------------------------------
// create the context object
const RiderContext = createContext<RiderContextValue | null>(null);


// ------------------------------------------------------------
// get the data that will be supplied to the context
export function RiderProvider({ children }: RiderProviderProps) {

  const riders = useData(getRiders).data;

  const riderLookup = new Map(riders.map(rider => [rider.rider_id, rider]));

  // supply the data to the context
  return (
    <RiderContext.Provider value={{ riders, riderLookup }}>
      {children}
    </RiderContext.Provider>
  )

}


// ------------------------------------------------------------
// retrieve the context's value
export function useRiders() {

  const context = useContext(RiderContext)

  if (context == null) {
    throw new Error("Rider Context is null and that shouldn't happen :(")
  }

  return context;

}