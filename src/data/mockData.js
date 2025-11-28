import { format, subDays, parseISO } from 'date-fns';

const INDIAN_STATES = [
    'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
    'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
    'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
    'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
    'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
    'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir',
    'Ladakh', 'Puducherry', 'Chandigarh', 'Andaman and Nicobar', 'Lakshadweep'
];

const CATEGORIES = ['Health', 'Disaster', 'Government', 'Other'];
const STATUSES = ['Active', 'Monitoring', 'Resolved'];
const PRIORITIES = ['Critical', 'High', 'Medium', 'Low'];

const SAMPLE_TOPICS = [
    { title: 'Fake COVID-19 cure circulating on WhatsApp', category: 'Health', priority: 'Critical' },
    { title: 'False flood warning causing panic in coastal areas', category: 'Disaster', priority: 'Critical' },
    { title: 'Misinformation about government subsidy eligibility', category: 'Government', priority: 'High' },
    { title: 'Doctored images of political rally attendance', category: 'Other', priority: 'High' },
    { title: 'Fake earthquake prediction spreading on social media', category: 'Disaster', priority: 'High' },
    { title: 'False claims about vaccine side effects', category: 'Health', priority: 'Critical' },
    { title: 'Misleading information about tax policy changes', category: 'Government', priority: 'Medium' },
    { title: 'Fabricated celebrity death rumors', category: 'Other', priority: 'Low' },
    { title: 'False water contamination alerts', category: 'Health', priority: 'High' },
    { title: 'Fake cyclone trajectory maps', category: 'Disaster', priority: 'Critical' },
];

const SAMPLE_CLAIMS = [
    'Drinking hot water cures COVID-19',
    'Government is shutting down all banks tomorrow',
    'Earthquake predicted for next week in Delhi',
    'New vaccine causes infertility',
    'Flood warning issued for all coastal cities',
    'PM announces free laptops for all students',
    'Cyclone to hit Mumbai in 24 hours',
    'Drinking turmeric water prevents cancer',
    'Government banning all social media platforms',
    'Fake video of minister making controversial statement',
];

// Generate random number between min and max
const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

// Generate random item from array
const randomItem = (arr) => arr[randomInt(0, arr.length - 1)];

// Generate random date within last N days
const randomDate = (daysAgo) => {
    const date = subDays(new Date(), randomInt(0, daysAgo));
    return date.toISOString();
};

// Generate individual claims (45K+)
const generateClaims = (count = 45000) => {
    const claims = [];
    for (let i = 0; i < count; i++) {
        claims.push({
            id: `claim-${i + 1}`,
            timestamp: randomDate(90),
            claimText: randomItem(SAMPLE_CLAIMS) + ` (variant ${i + 1})`,
            status: randomItem(STATUSES),
            confidence: randomInt(60, 99) / 100,
            location: randomItem(INDIAN_STATES),
            category: randomItem(CATEGORIES),
            topicId: `topic-${randomInt(1, 50)}`,
            source: randomItem(['WhatsApp', 'Facebook', 'Twitter', 'Instagram', 'Telegram']),
            verifiedBy: `Verifier ${randomInt(1, 100)}`,
            searchCount: randomInt(100, 50000)
        });
    }
    return claims;
};

// Generate aggregated topics (50+)
const generateTopics = (claims) => {
    const topics = [];
    for (let i = 0; i < 50; i++) {
        const priority = i < 5 ? 'Critical' : i < 15 ? 'High' : i < 30 ? 'Medium' : 'Low';
        const relatedClaims = claims.filter(c => c.topicId === `topic-${i + 1}`);
        const searchCount = relatedClaims.reduce((sum, c) => sum + c.searchCount, 0);
        const affectedStates = [...new Set(relatedClaims.map(c => c.location))];

        const sampleTopic = SAMPLE_TOPICS[i % SAMPLE_TOPICS.length];

        topics.push({
            id: `topic-${i + 1}`,
            title: `${sampleTopic.title} (${i + 1})`,
            category: sampleTopic.category,
            priority,
            status: randomItem(STATUSES),
            searchCount,
            confidence: randomInt(70, 99) / 100,
            affectedStates,
            claimCount: relatedClaims.length,
            trendVelocity: randomInt(-50, 200), // -50% to +200%
            firstDetected: randomDate(30),
            lastUpdated: randomDate(7),
            description: `Detailed analysis of ${sampleTopic.title.toLowerCase()}. Multiple variants detected across ${affectedStates.length} states.`
        });
    }

    // Sort by priority and search count
    return topics.sort((a, b) => {
        const priorityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
        if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
            return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        return b.searchCount - a.searchCount;
    });
};

// Generate time-series data for analytics
const generateTimeSeries = (days = 90) => {
    const series = [];
    for (let i = days; i >= 0; i--) {
        const date = subDays(new Date(), i);
        series.push({
            date: format(date, 'yyyy-MM-dd'),
            verifications: randomInt(300, 1200),
            falseClaims: randomInt(150, 600),
            responses: randomInt(50, 200)
        });
    }
    return series;
};

// Generate state-level statistics
const generateStateStats = () => {
    return INDIAN_STATES.map(state => ({
        state,
        claimCount: randomInt(500, 5000),
        trend: randomInt(-30, 150),
        sparklineData: Array.from({ length: 7 }, () => randomInt(50, 500))
    })).sort((a, b) => b.claimCount - a.claimCount).slice(0, 10);
};

// Generate response metrics
const generateResponseMetrics = () => ({
    smsSent: randomInt(50000, 200000),
    socialPosts: randomInt(500, 2000),
    emailCampaigns: randomInt(100, 500),
    pressReleases: randomInt(20, 100),
    totalReach: randomInt(5000000, 20000000),
    engagementRate: randomInt(15, 45) / 100
});

// Main data generation function
export const generateMockData = () => {
    const claims = generateClaims(45000);
    const topics = generateTopics(claims);
    const timeSeries = generateTimeSeries(90);
    const stateStats = generateStateStats();
    const responseMetrics = generateResponseMetrics();

    // Calculate overview stats
    const overviewStats = {
        totalVerifications: claims.length,
        falseClaims: claims.filter(c => c.confidence > 0.8).length,
        criticalTopics: topics.filter(t => t.priority === 'Critical').length,
        statesAffected: INDIAN_STATES.length
    };

    // Category breakdown
    const categoryBreakdown = CATEGORIES.map(cat => ({
        category: cat,
        count: claims.filter(c => c.category === cat).length
    }));

    return {
        claims,
        topics,
        timeSeries,
        stateStats,
        responseMetrics,
        overviewStats,
        categoryBreakdown,
        indianStates: INDIAN_STATES,
        categories: CATEGORIES,
        statuses: STATUSES,
        priorities: PRIORITIES
    };
};
