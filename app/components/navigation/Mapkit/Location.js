import { useEffect } from "react";

const Location = () => {
  useEffect(() => {
    const initializeMap = async () => {
      const response = await fetch("/api/mapkit-token");
      const { token } = await response.json();

      mapkit.init({
        authorizationCallback: function (done) {
          done(token);
        },
      });

      const map = new mapkit.Map("map");
      map.region = new mapkit.CoordinateRegion(
        new mapkit.Coordinate(37.7749, -122.4194), // Latitude, Longitude
        new mapkit.CoordinateSpan(0.1, 0.1)       // Span
      );
    };

    initializeMap();
  }, []);

  return <div id="map" style={{ width: "100%", height: "500px" }} />;
};

export default Location;
