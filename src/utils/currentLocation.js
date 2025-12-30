export async function currentLocation(lat,lon){
       const latitude = Number(lat);
    const longitude = Number(lon);
    
     try {
    
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            {
              headers: {
                "User-Agent": "SpamX/1.0 (irfancs176@gmail.com)", 
          "Accept": "application/json",
              },
            }
          );
    
          const data = await response.json();
          return data
    
        } catch (e) {
          console.log("ERROR:", e);
        }
}