import { useState } from 'react';
import { useObservedMapViewState } from '@mapconductor/js-sdk-react/internal';
import {
  AzureMapsViewState,
  type AzureMapsViewStateInterface,
  type AzureMapsViewStateParams,
} from '@mapconductor/js-for-azuremaps';

// The view state itself lives in @mapconductor/js-for-azuremaps, shared with
// vue-for-azuremaps. Only the React hook stays here.
export { AzureMapsViewState };
export type { AzureMapsViewStateInterface, AzureMapsViewStateParams };

export function useAzureMapsViewState(params: AzureMapsViewStateParams = {}): AzureMapsViewStateInterface {
  const [state] = useState(() => new AzureMapsViewState(params));
  useObservedMapViewState(state);
  return state;
}
