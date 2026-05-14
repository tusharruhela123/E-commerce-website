import { useState, useEffect } from "react";

function useCurrentLocation() {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState("");
  const [error, setError] = useState(null);

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation supported नहीं है");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setLocation({ latitude, longitude });

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          );

          const data = await response.json();

          const city =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            "";

          const state = data.address.state || "";
          const country = data.address.country || "";

          setAddress(`${city}, ${state}, ${country}`);
        } catch (err) {
          setError("Address fetch नहीं हो पाया");
        }
      },
      (err) => {
        setError(err.message);
      }
    );
  };

  useEffect(() => {
    getLocation();
  }, []);

  return { location, address, error, getLocation };
}

export default useCurrentLocation;