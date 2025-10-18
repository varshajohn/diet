// FILE: api/client.js
// Replace '192.168.1.100' with the actual IP address from your json-server
const API_BASE_URL = 'http://172.20.10.5:3000';

const apiClient = async (endpoint) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${endpoint}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return null;
  }
};

export default apiClient;