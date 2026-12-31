// The map logic (provider, controller, overlay controllers and renderers,
// designs, view state, zoom/altitude conversion) is
// @mapconductor/js-for-azuremaps, shared with vue-for-azuremaps. This package
// adds the React map view and the useAzureMapsViewState hook.
export {
  AzureMapsProvider,
  AzureMapsViewController,
  AzureMapsMapViewHolder,
  AzureMapsDesign,
  ZoomAltitudeConverter,
  toCameraPosition,
  toMapCameraPosition,
} from '@mapconductor/js-for-azuremaps';
export type {
  AzureMapsConfig,
  AzureMapsMapDesignType,
  AzureCameraParams,
} from '@mapconductor/js-for-azuremaps';
export { AzureMapsMapView } from './AzureMapsView.web';
export type { AzureMapsMapViewProps } from './AzureMapsView.web';
export { AzureMapsViewState, useAzureMapsViewState } from './AzureMapsViewState';
export type { AzureMapsViewStateInterface, AzureMapsViewStateParams } from './AzureMapsViewState';

// Per-feature controllers/renderers, exported for parity with the other
// providers' public structure and for advanced integrations.
export {
  AzureMapsMarkerController,
  AzureMapsMarkerOverlayRenderer,
  AzureMapsCircleController,
  AzureMapsCircleRenderer,
  AzureMapsPolylineController,
  AzureMapsPolylineRenderer,
  AzureMapsPolygonController,
  AzureMapsPolygonRenderer,
  AzureMapsGroundImageController,
  AzureMapsGroundImageRenderer,
  AzureMapsRasterLayerController,
  AzureMapsRasterLayerRenderer,
} from '@mapconductor/js-for-azuremaps';
