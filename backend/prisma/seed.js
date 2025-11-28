import { PrismaClient } from '@prisma/client';
import { subDays, format } from 'date-fns';

const prisma = new PrismaClient();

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

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const randomItem = (arr) => arr[randomInt(0, arr.length - 1)];

async function main() {
    console.log('Start seeding ...');

    // Clear existing data
    await prisma.claim.deleteMany();
    await prisma.topic.deleteMany();
    await prisma.dailyMetric.deleteMany();
    await prisma.stateStat.deleteMany();
    await prisma.responseMetric.deleteMany();

    // 1. Create Topics and Claims
    for (let i = 0; i < 50; i++) {
        const sampleTopic = SAMPLE_TOPICS[i % SAMPLE_TOPICS.length];
        const priority = i < 5 ? 'Critical' : i < 15 ? 'High' : i < 30 ? 'Medium' : 'Low';

        // Generate claims for this topic first to aggregate stats
        const numClaims = randomInt(50, 500);
        const topicClaims = [];
        const affectedStates = new Set();
        let topicSearchCount = 0;

        for (let j = 0; j < numClaims; j++) {
            const location = randomItem(INDIAN_STATES);
            affectedStates.add(location);
            const searchCount = randomInt(100, 5000);
            topicSearchCount += searchCount;

            topicClaims.push({
                text: randomItem(SAMPLE_CLAIMS) + ` (variant ${j + 1})`,
                status: randomItem(STATUSES),
                confidence: randomInt(60, 99) / 100,
                location: location,
                category: sampleTopic.category,
                source: randomItem(['WhatsApp', 'Facebook', 'Twitter', 'Instagram', 'Telegram']),
                verifiedBy: `Verifier ${randomInt(1, 100)}`,
                searchCount: searchCount,
                timestamp: subDays(new Date(), randomInt(0, 90))
            });
        }

        await prisma.topic.create({
            data: {
                title: `${sampleTopic.title} (${i + 1})`,
                category: sampleTopic.category,
                priority: priority,
                status: randomItem(STATUSES),
                searchCount: topicSearchCount,
                confidence: randomInt(70, 99) / 100,
                affectedStates: JSON.stringify([...affectedStates]),
                claimCount: numClaims,
                trendVelocity: randomInt(-50, 200),
                firstDetected: subDays(new Date(), randomInt(10, 30)),
                description: `Detailed analysis of ${sampleTopic.title.toLowerCase()}. Multiple variants detected across ${affectedStates.size} states.`,
                claims: {
                    create: topicClaims
                }
            }
        });
    }

    // 2. Create Daily Metrics
    for (let i = 90; i >= 0; i--) {
        await prisma.dailyMetric.create({
            data: {
                date: subDays(new Date(), i),
                verifications: randomInt(300, 1200),
                falseClaims: randomInt(150, 600),
                responses: randomInt(50, 200)
            }
        });
    }

    // 3. Create State Stats
    for (const state of INDIAN_STATES) {
        await prisma.stateStat.create({
            data: {
                state: state,
                claimCount: randomInt(500, 5000),
                trend: randomInt(-30, 150),
                sparkline: JSON.stringify(Array.from({ length: 7 }, () => randomInt(50, 500)))
            }
        });
    }

    // 4. Create Response Metrics
    await prisma.responseMetric.create({
        data: {
            smsSent: randomInt(50000, 200000),
            socialPosts: randomInt(500, 2000),
            emailCampaigns: randomInt(100, 500),
            pressReleases: randomInt(20, 100),
            totalReach: randomInt(5000000, 20000000),
            engagementRate: randomInt(15, 45) / 100
        }
    });

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
