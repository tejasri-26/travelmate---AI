import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { source, destination } = await request.json();

    const apiKey = process.env.ORS_API_KEY;

    // Convert city names to coordinates
    const geoSource = await fetch(
      `https://api.openrouteservice.org/geocode/search?api_key=${apiKey}&text=${encodeURIComponent(
        source
      )}`
    );

    const sourceData = await geoSource.json();

    const geoDestination = await fetch(
      `https://api.openrouteservice.org/geocode/search?api_key=${apiKey}&text=${encodeURIComponent(
        destination
      )}`
    );

    const destinationData = await geoDestination.json();

    if (
      !sourceData.features?.length ||
      !destinationData.features?.length
    ) {
      return NextResponse.json({
  success: false,
  error: "Location not found",
});
    }

    const start =
      sourceData.features[0].geometry.coordinates;

    const end =
      destinationData.features[0].geometry.coordinates;

    // Get driving route
    const routeResponse = await fetch(
      "https://api.openrouteservice.org/v2/directions/driving-car/geojson",
      {
        method: "POST",
        headers: {
          Authorization: apiKey!,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          coordinates: [start, end],
        }),
      }
    );

    const routeData = await routeResponse.json();

    return NextResponse.json(routeData);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to fetch route." },
      { status: 500 }
    );
  }
}