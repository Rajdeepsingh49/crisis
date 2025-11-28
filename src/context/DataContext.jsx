import { createContext, useContext, useState, useEffect } from 'react';
import { generateMockData } from '../data/mockData';

const DataContext = createContext();

export const useData = () => {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within DataProvider');
    }
    return context;
};

export const DataProvider = ({ children }) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [overviewRes, topicsRes, claimsRes, analyticsRes] = await Promise.all([
                fetch('/api/dashboard/overview'),
                fetch('/api/topics'),
                fetch('/api/claims'),
                fetch('/api/analytics')
            ]);

            if (!overviewRes.ok || !topicsRes.ok || !claimsRes.ok || !analyticsRes.ok) {
                throw new Error('Failed to fetch data');
            }

            const overview = await overviewRes.json();
            const topics = await topicsRes.json();
            const claimsData = await claimsRes.json();
            const analytics = await analyticsRes.json();

            setData({
                ...overview, // overviewStats, trendingTopics, recentActivity, stateStats
                topics,
                claims: claimsData.claims,
                timeSeries: analytics.timeSeries,
                responseMetrics: analytics.responseMetrics,
                categoryBreakdown: analytics.categoryBreakdown,
                // Static data for filters
                indianStates: [
                    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
                    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
                    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
                    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
                    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
                    'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir',
                    'Ladakh', 'Puducherry', 'Chandigarh', 'Andaman and Nicobar', 'Lakshadweep'
                ],
                categories: ['Health', 'Disaster', 'Government', 'Other'],
                statuses: ['Active', 'Monitoring', 'Resolved'],
                priorities: ['Critical', 'High', 'Medium', 'Low']
            });
            setError(null);
        } catch (err) {
            console.error('Error fetching data:', err);
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const refreshData = () => fetchData();

    return (
        <DataContext.Provider value={{ ...data, loading, error, refreshData }}>
            {children}
        </DataContext.Provider>
    );
};
