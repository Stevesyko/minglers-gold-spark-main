import { useEffect, useState } from "react";

type Coordinates = {
  latitude: number;
  longitude: number;
} | null;

export const useGeolocation = () => {
  const [coords, setCoords] = useState<Coordinates>(null);
  const [error, setError] = useState<string | null>(null);
  const [permissionState, setPermissionState] = useState<
    PermissionState | "unsupported" | "unknown"
  >("unknown");

  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setPermissionState("unsupported");
      return;
    }

    let canceled = false;

    const handleSuccess = (position: GeolocationPosition) => {
      if (canceled) return;
      setCoords({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      });
      setError(null);
    };

    const handleError = (err: GeolocationPositionError) => {
      if (canceled) return;
      setError(err.message);
    };

    navigator.geolocation.getCurrentPosition(handleSuccess, handleError, {
      enableHighAccuracy: true,
      timeout: 10000,
    });

    if ("permissions" in navigator) {
      navigator.permissions
        .query({ name: "geolocation" })
        .then((status) => {
          if (!canceled) setPermissionState(status.state);
          status.onchange = () => {
            if (!canceled) setPermissionState(status.state);
          };
        })
        .catch(() => setPermissionState("unknown"));
    }

    return () => {
      canceled = true;
    };
  }, []);

  return { coords, error, permissionState };
};

