function getLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        // Generate Google Maps link
        const mapsLink = `https://www.google.com/maps?q=${lat},${lon}`;

        // Put the link into the location input field
        document.getElementById("location").value = mapsLink;
      },
      () => {
        alert("Unable to retrieve your location.");
      }
    );
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}



