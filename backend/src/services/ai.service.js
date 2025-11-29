import Groq from 'groq-sdk';

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

export const generateResponsePlan = async (topic) => {
    const prompt = `
    You are an expert Crisis Management AI. Your goal is to detect misinformation, verify claims, and produce accessible corrections.
    
    Analyze the following crisis topic:
    Topic: ${topic.title}
    Description: ${topic.description}
    Priority: ${topic.priority}
    Affected States: ${topic.affectedStates}
    
    Return ONLY a JSON object with the following structure:
    {
        "analysis": "Strategic analysis of the situation.",
        "verification": {
            "status": "Verified" | "Debunked" | "Unverified",
            "confidence": 0-100,
            "sources": ["Source 1", "Source 2"],
            "explanation": "Clear, accessible explanation of why this is true/false."
        },
        "accessible_correction": "A simple, jargon-free explanation suitable for diverse audiences (max 2 sentences).",
        "actions": {
            "sms": {
                "message": "Urgent SMS content (max 160 chars)",
                "audience": "Target audience"
            },
            "social": {
                "platform": ["twitter", "facebook"],
                "caption": "Social media post caption with hashtags"
            },
            "press": {
                "title": "Press Release Headline",
                "content": "Brief press release body"
            }
        }
    }
    `;

    try {
        console.log('Generating response plan...');
        const completion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.5,
            response_format: { type: 'json_object' }
        });

        console.log('Plan generated successfully');
        return JSON.parse(completion.choices[0]?.message?.content || '{}');
    } catch (error) {
        console.error('AI Service Error Details:', error.message);
        console.error('Full error:', error);
        throw new Error(`Failed to generate plan: ${error.message}`);
    }
};

export const chatWithAI = async (message, context = '') => {
    const systemPrompt = `
    You are CrisisGuard Copilot, a helpful assistant for crisis management.
    Be concise, professional, and action-oriented.
    Current Context: ${context}
    `;

    try {
        console.log('Attempting to call Groq API...');
        console.log('API Key exists:', !!process.env.GROQ_API_KEY);

        const completion = await groq.chat.completions.create({
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: message }
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.7
        });

        console.log('Groq API call successful');
        return completion.choices[0]?.message?.content;
    } catch (error) {
        console.error('AI Chat Error Details:', error.message);
        console.error('Full error:', error);
        throw new Error(`Failed to get response: ${error.message}`);
    }
};

export const verifyClaim = async (claimText, audience = 'general') => {
    const audiencePrompts = {
        general: "general public (clear, simple language)",
        child: "children (explain like I'm 5, reassuring tone)",
        expert: "policy makers (technical, data-driven)",
        spanish: "Spanish speakers (translate and adapt context)"
    };

    const prompt = `
    You are an Agentic AI capable of scanning multiple content streams (social media, news, scientific reports) to detect misinformation.
    
    Task:
    1. Scan your knowledge base as if analyzing real-time data streams.
    2. Verify the following claim: "${claimText}"
    3. Cross-reference with multiple reliable sources.
    4. Produce a correction adapted for: ${audiencePrompts[audience] || audiencePrompts.general}.
    
    Return ONLY a JSON object:
    {
        "is_misinformation": boolean,
        "confidence": number (0-100),
        "trust_score": number (0-100, where 100 is absolute truth),
        "correction": "The explanation/correction adapted for the target audience.",
        "sources": ["List 2-3 specific credible sources"],
        "stream_analysis": {
            "scanned_count": "Estimated number of posts/articles analyzed (e.g., '1,240 tweets, 15 news articles')",
            "trend_direction": "Rising" | "Falling" | "Stable"
        },
        "source_breakdown": {
            "academic": number (percentage 0-100),
            "news": number (percentage 0-100),
            "social": number (percentage 0-100)
        },
        "credibility_map": [
            { "source": "Source Name", "type": "Academic" | "News" | "Social", "rating": "High" | "Medium" | "Low" }
        ]
    }
    `;

    try {
        const completion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.3,
            response_format: { type: 'json_object' }
        });

        return JSON.parse(completion.choices[0]?.message?.content || '{}');
    } catch (error) {
        console.error('Verification Error:', error);
        throw new Error('Failed to verify claim');
    }
};
