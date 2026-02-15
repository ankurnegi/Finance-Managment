const API_BASE_URL = 'http://localhost:5001/api';

export const getFinancialAdvice = async (salaryData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/financial-advice`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(salaryData),
    });
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

export const checkHealth = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return await response.json();
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

export const getCities = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/cities`);
    return await response.json();
  } catch (error) {
    console.error('Failed to fetch cities:', error);
    throw error;
  }
};