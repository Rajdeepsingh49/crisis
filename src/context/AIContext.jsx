import { createContext, useContext, useState } from 'react';

const AIContext = createContext();

export const useAI = () => {
    const context = useContext(AIContext);
    if (!context) {
        throw new Error('useAI must be used within AIProvider');
    }
    return context;
};

export const AIProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'system', content: 'Hello! I am CrisisGuard Copilot. How can I assist you today?' }
    ]);
    const [activePlan, setActivePlan] = useState(null);
    const [loading, setLoading] = useState(false);

    const toggleCopilot = () => setIsOpen(!isOpen);

    const generatePlan = async (topic) => {
        setIsOpen(true);
        setLoading(true);
        setMessages(prev => [...prev, { role: 'user', content: `Generate a response plan for: ${topic.title}` }]);

        try {
            const res = await fetch('/api/ai/plan', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic })
            });
            const plan = await res.json();

            setActivePlan(plan);
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: 'I have generated a response plan based on the analysis. You can review and execute it below.',
                type: 'plan',
                data: plan
            }]);
        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I failed to generate a plan.' }]);
        } finally {
            setLoading(false);
        }
    };

    const sendMessage = async (text) => {
        setMessages(prev => [...prev, { role: 'user', content: text }]);
        setLoading(true);

        try {
            const res = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text })
            });
            const data = await res.json();

            setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error.' }]);
        } finally {
            setLoading(false);
        }
    };

    const verifyClaim = async (claim, audience = 'general') => {
        setIsOpen(true);
        setLoading(true);
        setMessages(prev => [...prev, { role: 'user', content: `Verify claim: "${claim}" (Audience: ${audience})` }]);

        try {
            const res = await fetch('/api/ai/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ claim, audience })
            });
            const result = await res.json();

            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `Verification Result: ${result.is_misinformation ? '⚠️ Misinformation Detected' : '✅ Verified'}`,
                type: 'verification',
                data: { ...result, claim } // Pass claim back for re-verification
            }]);
        } catch (error) {
            console.error(error);
            setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, verification failed.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AIContext.Provider value={{
            isOpen,
            toggleCopilot,
            messages,
            sendMessage,
            generatePlan,
            activePlan,
            loading,
            verifyClaim
        }}>
            {children}
        </AIContext.Provider>
    );
};
