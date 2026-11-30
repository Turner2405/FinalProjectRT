const API_URL = "http://localhost:8000";

export async function getData(endpoint: string) {

    const response = await fetch(`${API_URL}/${endpoint}`);

    if (!response.ok) {
        throw new Error("Error retrieving data");
    }

    return response.json();
}