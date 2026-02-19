import {useEffect, useState, useCallback} from 'react';

function useCurrencyInfo(){
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchCurrencyData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await fetch(`https://api.exchangerate-api.com/v4/latest/USD`);
            if (!res.ok) {
                throw new Error('Failed to fetch currency data');
            }

            const data = await res.json();
            setData(data);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCurrencyData();
    }, [fetchCurrencyData]);

    return { data, loading, error };
}

export default useCurrencyInfo;