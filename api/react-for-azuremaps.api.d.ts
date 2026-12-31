import { AzureMapsViewStateParams, AzureMapsViewStateInterface } from '@mapconductor/js-for-azuremaps';
export { AzureCameraParams, AzureMapsCircleController, AzureMapsCircleRenderer, AzureMapsConfig, AzureMapsDesign, AzureMapsGroundImageController, AzureMapsGroundImageRenderer, AzureMapsMapDesignType, AzureMapsMapViewHolder, AzureMapsMarkerController, AzureMapsMarkerOverlayRenderer, AzureMapsPolygonController, AzureMapsPolygonRenderer, AzureMapsPolylineController, AzureMapsPolylineRenderer, AzureMapsProvider, AzureMapsRasterLayerController, AzureMapsRasterLayerRenderer, AzureMapsViewController, AzureMapsViewState, AzureMapsViewStateInterface, AzureMapsViewStateParams, ZoomAltitudeConverter, toCameraPosition, toMapCameraPosition } from '@mapconductor/js-for-azuremaps';
import React from 'react';
import { MapViewBaseProps, MarkerTilingOptions, PolylineTilingOptions, CircleTilingOptions, GeoRectBounds } from '@mapconductor/js-sdk-core';

declare function useAzureMapsViewState(params?: AzureMapsViewStateParams): AzureMapsViewStateInterface;

interface AzureMapsMapViewProps extends MapViewBaseProps<AzureMapsViewStateInterface> {
    style?: React.CSSProperties;
    containerStyle?: React.CSSProperties;
    markerTilingOptions?: MarkerTilingOptions;
    /**
     * When to draw polylines as raster tiles ({@link PolylineTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the polylines are
     * handed to the map.
     */
    polylineTilingOptions?: PolylineTilingOptions;
    /**
     * When to draw circles as raster tiles ({@link CircleTilingOptions.Default} if omitted).
     * Read when the map is created; a later value applies from the next time the circles are
     * handed to the map.
     */
    circleTilingOptions?: CircleTilingOptions;
    minZoom?: number;
    maxZoom?: number;
    /** Restricts panning so the camera center cannot leave this rectangle. */
    restrictBounds?: GeoRectBounds;
    onError?: (error: Error) => void;
    children?: React.ReactNode;
}
/**
 * Azure Maps React component.
 *
 * Note: You must import the Azure Maps CSS separately:
 * import '@mapconductor/react-for-azuremaps/style.css';
 */
declare function AzureMapsMapView({ state, mapStyle, onStyleDiagnostics, className, style, containerStyle, markerTilingOptions, polylineTilingOptions, circleTilingOptions, minZoom, maxZoom, restrictBounds, cameraRestriction, onError, onMapLoaded, onMapClick, onMapLongClick, onCameraMoveStart, onCameraMove, onCameraMoveEnd, children, }: AzureMapsMapViewProps): React.JSX.Element;

export { AzureMapsMapView, useAzureMapsViewState };
export type { AzureMapsMapViewProps };
