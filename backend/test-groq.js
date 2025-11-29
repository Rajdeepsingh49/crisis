import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config();

console.log('Testing Groq API...');
console.log('API Key loaded:', process.env.GROQ_API_KEY ? 'YES' : 'NO');
console.log('API Key length:', process.env.GROQ_API_KEY?.length);
console.log('API Key starts with gsk_:', process.env.GROQ_API_KEY?.startsWith('gsk_'));

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

async function test() {
    try {
        console.log('\nCalling Groq API...');
        const completion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: 'Say hello' }],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.7
        });

        console.log('SUCCESS!');
        console.log('Response:', completion.choices[0]?.message?.content);
    } catch (error) {
        console.error('ERROR:', error.message);
        console.error('Full error:', error);
    }
}

test();
