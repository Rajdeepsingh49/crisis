import { useState, useRef, useEffect } from 'react';
import { useAI } from '../context/AIContext';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, X, Send, Zap, Edit, CheckCircle, AlertTriangle, BarChart2, Globe, Baby, BookOpen, Shield, Newspaper, Users, GraduationCap } from 'lucide-react';
import { Button } from './Button';

export const CrisisCopilot = () => {
    const { isOpen, toggleCopilot, messages, sendMessage, loading, verifyClaim } = useAI();
    const [input, setInput] = useState('');
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        sendMessage(input);
        setInput('');
    };

    const handleExecute = (actionType, data) => {
        // Navigate to Response Tools with pre-filled data
        navigate('/response-tools', { state: { actionType, data } });
        toggleCopilot();
    };

    if (!isOpen) {
        return (
            <button
                onClick={toggleCopilot}
                className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-status-low to-status-monitoring text-white rounded-full shadow-lg hover:scale-105 transition-transform z-50 flex items-center gap-2"
            >
                <Zap size={24} fill="currentColor" />
                <span className="font-bold">AI Copilot</span>
            </button>
        );
    }

    return (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden animate-fade-in">
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-status-low to-status-monitoring text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Zap size={20} fill="currentColor" />
                    <h3 className="font-bold">Crisis Copilot</h3>
                </div>
                <button onClick={toggleCopilot} className="hover:bg-white/20 rounded-lg p-1">
                    <X size={20} />
                </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background dark:bg-dark-background">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] rounded-2xl p-3 ${msg.role === 'user'
                            ? 'bg-status-low text-white rounded-tr-none'
                            : 'bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded-tl-none'
                            }`}>
                            {msg.type === 'plan' ? (
                                <div className="space-y-3">
                                    <p className="font-medium text-sm border-b border-border dark:border-dark-border pb-2">
                                        🛡️ Response Plan Generated
                                    </p>
                                    <p className="text-sm italic">{msg.data.analysis}</p>

                                    <div className="space-y-2">
                                        {/* SMS Action */}
                                        <div className="p-2 bg-background dark:bg-dark-background rounded border border-border dark:border-dark-border">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs font-bold uppercase text-status-low">SMS Alert</span>
                                                <Button size="sm" variant="secondary" className="h-6 text-xs" onClick={() => handleExecute('sms', msg.data.actions.sms)}>
                                                    <Edit size={12} className="mr-1" /> Edit
                                                </Button>
                                            </div>
                                            <p className="text-xs text-text-secondary dark:text-dark-text-secondary line-clamp-2">
                                                "{msg.data.actions.sms.message}"
                                            </p>
                                        </div>

                                        {/* Social Action */}
                                        <div className="p-2 bg-background dark:bg-dark-background rounded border border-border dark:border-dark-border">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs font-bold uppercase text-status-monitoring">Social Post</span>
                                                <Button size="sm" variant="secondary" className="h-6 text-xs" onClick={() => handleExecute('social', msg.data.actions.social)}>
                                                    <Edit size={12} className="mr-1" /> Edit
                                                </Button>
                                            </div>
                                            <p className="text-xs text-text-secondary dark:text-dark-text-secondary line-clamp-2">
                                                "{msg.data.actions.social.caption}"
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ) : msg.type === 'verification' ? (
                                <div className="space-y-3">
                                    <p className="font-medium text-sm border-b border-border dark:border-dark-border pb-2 flex items-center gap-2">
                                        {msg.data.is_misinformation ? <AlertTriangle size={16} className="text-status-critical" /> : <CheckCircle size={16} className="text-status-success" />}
                                        Verification Result
                                    </p>

                                    <div className={`p-2 rounded text-xs font-bold ${msg.data.is_misinformation ? 'bg-status-critical/10 text-status-critical' : 'bg-status-success/10 text-status-success'}`}>
                                        {msg.data.is_misinformation ? 'MISINFORMATION DETECTED' : 'VERIFIED ACCURATE'}
                                    </div>

                                    {/* Advanced Source Analysis */}
                                    {msg.data.trust_score !== undefined && (
                                        <div className="bg-surface dark:bg-dark-surface rounded-xl border border-border dark:border-dark-border p-3 space-y-3">
                                            {/* Trust Score Header */}
                                            <div className="flex items-center justify-between">
                                                <span className="text-xs font-bold uppercase text-text-secondary dark:text-dark-text-secondary">Trust Score</span>
                                                <div className="flex items-center gap-1">
                                                    <Shield size={14} className={msg.data.trust_score > 70 ? 'text-status-success' : msg.data.trust_score > 40 ? 'text-status-medium' : 'text-status-critical'} />
                                                    <span className={`text-sm font-bold ${msg.data.trust_score > 70 ? 'text-status-success' : msg.data.trust_score > 40 ? 'text-status-medium' : 'text-status-critical'}`}>
                                                        {msg.data.trust_score}/100
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Trust Meter */}
                                            <div className="h-2 w-full bg-border dark:bg-dark-border rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full transition-all duration-1000 ${msg.data.trust_score > 70 ? 'bg-status-success' : msg.data.trust_score > 40 ? 'bg-status-medium' : 'bg-status-critical'}`}
                                                    style={{ width: `${msg.data.trust_score}%` }}
                                                />
                                            </div>

                                            {/* Source Breakdown */}
                                            {msg.data.source_breakdown && (
                                                <div className="space-y-1.5">
                                                    <p className="text-[10px] font-semibold text-text-secondary dark:text-dark-text-secondary uppercase">Source Composition</p>
                                                    <div className="flex gap-1 h-8">
                                                        {msg.data.source_breakdown.academic > 0 && (
                                                            <div className="bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center gap-1 rounded text-[10px] font-medium transition-all hover:bg-blue-500/30" style={{ width: `${msg.data.source_breakdown.academic}%` }} title="Academic Sources">
                                                                <GraduationCap size={10} /> {msg.data.source_breakdown.academic}%
                                                            </div>
                                                        )}
                                                        {msg.data.source_breakdown.news > 0 && (
                                                            <div className="bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center gap-1 rounded text-[10px] font-medium transition-all hover:bg-purple-500/30" style={{ width: `${msg.data.source_breakdown.news}%` }} title="News Outlets">
                                                                <Newspaper size={10} /> {msg.data.source_breakdown.news}%
                                                            </div>
                                                        )}
                                                        {msg.data.source_breakdown.social > 0 && (
                                                            <div className="bg-orange-500/20 text-orange-600 dark:text-orange-400 flex items-center justify-center gap-1 rounded text-[10px] font-medium transition-all hover:bg-orange-500/30" style={{ width: `${msg.data.source_breakdown.social}%` }} title="Social Media">
                                                                <Users size={10} /> {msg.data.source_breakdown.social}%
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Stream Stats */}
                                            {msg.data.stream_analysis && (
                                                <div className="flex items-center justify-between text-[10px] text-text-secondary dark:text-dark-text-secondary pt-2 border-t border-border dark:border-dark-border">
                                                    <div className="flex items-center gap-1">
                                                        <BarChart2 size={10} />
                                                        <span>Scanned: {msg.data.stream_analysis.scanned_count}</span>
                                                    </div>
                                                    <span className="px-1.5 py-0.5 bg-surface dark:bg-dark-background rounded border border-border dark:border-dark-border">
                                                        Trend: {msg.data.stream_analysis.trend_direction}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <p className="text-sm">{msg.data.correction || msg.data.explanation}</p>

                                    {/* Audience Adaptation */}
                                    <div className="pt-2 border-t border-border dark:border-dark-border">
                                        <p className="text-xs font-semibold mb-2 text-text-secondary dark:text-dark-text-secondary">Adapt Explanation For:</p>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => verifyClaim(msg.data.claim, 'child')}
                                                className="p-1.5 bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded hover:bg-border dark:hover:bg-dark-border transition-colors"
                                                title="Explain for Children"
                                            >
                                                <Baby size={16} />
                                            </button>
                                            <button
                                                onClick={() => verifyClaim(msg.data.claim, 'expert')}
                                                className="p-1.5 bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded hover:bg-border dark:hover:bg-dark-border transition-colors"
                                                title="Expert Analysis"
                                            >
                                                <BookOpen size={16} />
                                            </button>
                                            <button
                                                onClick={() => verifyClaim(msg.data.claim, 'spanish')}
                                                className="p-1.5 bg-surface dark:bg-dark-surface border border-border dark:border-dark-border rounded hover:bg-border dark:hover:bg-dark-border transition-colors"
                                                title="Translate to Spanish"
                                            >
                                                <Globe size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    {msg.data.sources && (
                                        <div className="text-xs text-text-secondary dark:text-dark-text-secondary">
                                            <p className="font-semibold mb-1">Sources:</p>
                                            <ul className="list-disc pl-4">
                                                {msg.data.sources.map((source, i) => (
                                                    <li key={i}>{source}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <p className="text-sm">{msg.content}</p>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start">
                        <div className="bg-surface dark:bg-dark-surface p-3 rounded-2xl rounded-tl-none border border-border dark:border-dark-border">
                            <div className="flex gap-1">
                                <span className="w-2 h-2 bg-text-tertiary rounded-full animate-bounce" />
                                <span className="w-2 h-2 bg-text-tertiary rounded-full animate-bounce delay-100" />
                                <span className="w-2 h-2 bg-text-tertiary rounded-full animate-bounce delay-200" />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-3 bg-surface dark:bg-dark-surface border-t border-border dark:border-dark-border flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask Copilot..."
                    className="flex-1 bg-background dark:bg-dark-background border border-border dark:border-dark-border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-status-low"
                />
                <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="p-2 bg-status-low text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
                >
                    <Send size={18} />
                </button>
            </form>
        </div>
    );
};
