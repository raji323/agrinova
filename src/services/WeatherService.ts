import axios from "axios";

const API_KEY = "afed794135771c4d514b06561a3d5059"; // Replace this
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export const getWeatherData = async (city: string) => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Error fetching weather data:", error.response?.data || error.message);
    throw new Error("Error fetching weather data. Please check the city name.");
  }
};
