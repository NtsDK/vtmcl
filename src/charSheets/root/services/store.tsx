import React, {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";

import { CharSheet, ErrorDescription } from "../domain";
import { SavedSheet, saveCharSheetInLS } from "../infrastructure/lsDbService";
import {
  CombinedRootService,
  ErrorDescriptionService,
} from "../application/ports";
import { CombinedGenericService } from "../../generic/application/ports";
import { CombinedCtDService } from "../../ctd/application/ports";
import { CombinedVtMService } from "../../vtm/application/ports";
import { CombinedMiscService } from "../../misc/application/ports";
import { miscActions } from "../../misc/services/actions";
import { genericActions } from "../../generic/services/actions";
import { vtmActions } from "../../vtm/services/actions";
import { ctdActions } from "../../ctd/services/actions";
import { hh2Actions } from "../../hh2/services/actions";
import { CombinedHH2Service } from "../../hh2/application/ports";
import { CombinedMtAService } from "../../mta/application/ports";
import { mtaActions } from "../../mta/services/actions";

import { initialCharSheet } from "./initialValues";
import { getLimits } from "./getLimits";
import { CompositeReducer } from "./CompositeReducer";
import { rootActions } from "./actions";

type TakeActions<Reducer> =
  Reducer extends CompositeReducer<any, infer T> ? T : never;

type TakeActionPairs<R extends { type: string; props: any }> = R extends unknown
  ? [R["type"], R["props"]]
  : never;

type MergeTuples<T extends { type: string; props: any }> = {
  [key in TakeActionPairs<T> as key[0]]: (...rest: key[1]) => void;
};

export interface StateStore
  extends
    CombinedRootService,
    CombinedGenericService,
    CombinedCtDService,
    CombinedVtMService,
    CombinedMiscService,
    CombinedHH2Service,
    CombinedMtAService,
    ErrorDescriptionService {
  freebieStart?: CharSheet;
  setFreebieStart(sheet?: CharSheet): void;
  storageError: "unreadable" | "unsaved" | null;
}

const StoreContext = createContext<StateStore | null>(null);
export function useStore(): StateStore {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Missing character sheet provider");
  return store;
}

interface ProviderProps {
  saved?: SavedSheet;
}

const reducer = new CompositeReducer<CharSheet>()
  .assign(rootActions)
  .assign(miscActions)
  .assign(genericActions)
  .assign(vtmActions)
  .assign(ctdActions)
  .assign(hh2Actions)
  .assign(mtaActions);

export const Provider: React.FC<PropsWithChildren<ProviderProps>> = ({
  children,
  saved,
}) => {
  const [charSheet, dispatch] = useReducer(
    reducer.reduce,
    saved?.sheet ?? initialCharSheet,
  );
  const [freebieStart, setFreebieStart] = useState<CharSheet>();
  const [storageError, setStorageError] = useState<StateStore["storageError"]>(
    saved?.unreadable ? "unreadable" : null,
  );
  const limits = getLimits(charSheet);

  useEffect(() => {
    // Never replace a saved sheet that could not be read.
    if (saved?.unreadable) return;
    try {
      saveCharSheetInLS(charSheet);
      setStorageError(null);
    } catch {
      setStorageError("unsaved");
    }
  }, [charSheet, saved]);

  const [errorDescription, setErrorDescription] =
    useState<ErrorDescription | null>(null);

  const functions = useMemo(() => {
    return Object.keys(reducer.actionMap).reduce(
      (acc, el) => {
        // @ts-ignore
        acc[el] = function (...rest: any[]) {
          if (el === "setCharSheet" || el === "setPreset") {
            setFreebieStart(undefined);
          }
          // @ts-ignore
          dispatch({ type: el, props: [...rest] });
        };
        return acc;
      },
      {} as MergeTuples<TakeActions<typeof reducer>>,
    );
  }, [dispatch]);

  const value: StateStore = {
    ...charSheet,
    ...functions,

    limits,
    storageError,
    freebieStart,
    setFreebieStart,

    charSheet,
    errorDescription,
    setErrorDescription,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
};
