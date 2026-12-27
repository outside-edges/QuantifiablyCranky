import type { Stats } from "../types/Stats";
import type { Ride } from "../types/Ride";
import type { Rider } from "../types/Rider";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

// ------------------------------------------------------------
// GET STATS
export async function getStats(): Promise<Stats[]> {

  const response = await fetch(`${API_BASE_URL}/stats`);

  if (!response.ok) {
    throw new Error("Failed to retrieve stats");
  }

  return response.json();

}


// ------------------------------------------------------------
// GET RIDES
export async function getRides(): Promise<Ride[]> {
  const response = await fetch(`${API_BASE_URL}/rides`);

  if (!response.ok) {
    throw new Error("Failed to fetch rides");
  }

  return response.json();
}


// ------------------------------------------------------------
// GET RIDERS
export async function getRiders(): Promise<Rider[]> {
  const response = await fetch(`${API_BASE_URL}/riders`);

  if (!response.ok) {
    throw new Error("Failed to fetch riders");
  }

  return response.json();
}