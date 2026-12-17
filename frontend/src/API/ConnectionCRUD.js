
const BASE_URL = import.meta.env.VITE_API_URL
export const tester = async () => {
    try {
        const response = await fetch(
            `${BASE_URL}/api/test/setup`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error('Error in tester:', error);
        throw error;
    }
};

