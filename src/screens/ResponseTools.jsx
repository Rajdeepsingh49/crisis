import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { useData } from '../context/DataContext';
import { Send, Share2, Mail, FileText, Bell, Calendar, DollarSign } from 'lucide-react';
import { Spinner } from '../components/Spinner';

const ResponseTools = () => {
    const { indianStates = [], loading, error } = useData();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState('sms');
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [confirmAction, setConfirmAction] = useState('');

    // Pre-fill from AI Plan
    useEffect(() => {
        if (location.state?.actionType && location.state?.data) {
            const { actionType, data } = location.state;
            if (actionType === 'sms') {
                setActiveTab('sms');
                setSmsMessage(data.message || '');
                // Try to map audience if possible, or default to all
            } else if (actionType === 'social') {
                setActiveTab('social');
                setSocialCaption(data.caption || '');
            }
        }
    }, [location.state]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Spinner size="lg" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 bg-status-critical/10 text-status-critical rounded-lg border border-status-critical/20">
                Error loading data: {error}
            </div>
        );
    }

    // SMS Alert State
    const [smsAudience, setSmsAudience] = useState('all');
    const [smsState, setSmsState] = useState('');
    const [smsMessage, setSmsMessage] = useState('');
    const [smsLanguage, setSmsLanguage] = useState('english');
    const [smsSchedule, setSmsSchedule] = useState('now');

    // Social Post State
    const [socialPlatforms, setSocialPlatforms] = useState({
        twitter: true,
        facebook: true,
        instagram: false,
        whatsapp: false
    });
    const [socialCaption, setSocialCaption] = useState('');
    const [socialLanguage, setSocialLanguage] = useState('english');

    // Email State
    const [emailSubject, setEmailSubject] = useState('');
    const [emailBody, setEmailBody] = useState('');

    // Press Release State
    const [pressRelease, setPressRelease] = useState('');

    // Alert Agencies State
    const [selectedAgencies, setSelectedAgencies] = useState({
        health: false,
        disaster: false,
        police: false,
        information: false
    });

    const tabs = [
        { id: 'sms', label: 'SMS Alert', icon: Send },
        { id: 'social', label: 'Social Post', icon: Share2 },
        { id: 'email', label: 'Email Campaign', icon: Mail },
        { id: 'press', label: 'Press Release', icon: FileText },
        { id: 'agencies', label: 'Alert Agencies', icon: Bell }
    ];

    const handleConfirm = () => {
        alert(`${confirmAction} sent successfully!`);
        setShowConfirmModal(false);
    };

    const handleSendSMS = () => {
        setConfirmAction('SMS Alert');
        setShowConfirmModal(true);
    };

    const handlePublishSocial = () => {
        setConfirmAction('Social Post');
        setShowConfirmModal(true);
    };

    const handleSendEmail = () => {
        setConfirmAction('Email Campaign');
        setShowConfirmModal(true);
    };

    const handleDownloadPress = () => {
        alert('Press release downloaded as PDF');
    };

    const handleAlertAgencies = () => {
        setConfirmAction('Agency Alert');
        setShowConfirmModal(true);
    };

    const charCount = smsMessage.length;
    const charLimit = 160;
    const estimatedCost = smsAudience === 'all' ? 50000 : smsAudience === 'geographic' ? 10000 : 100;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold mb-1">Response Tools</h1>
                <p className="text-text-secondary dark:text-dark-text-secondary">
                    Take immediate action on misinformation
                </p>
            </div>

            {/* Tab Navigation */}
            <Card className="p-2">
                <div className="flex gap-1 flex-wrap">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${activeTab === tab.id
                                ? 'bg-status-low text-white'
                                : 'hover:bg-surface dark:hover:bg-dark-background'
                                }`}
                        >
                            <tab.icon size={18} />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </Card>

            {/* Tab Content */}
            <Card className="p-4">
                {/* SMS Alert Tab */}
                {activeTab === 'sms' && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">SMS Alert</h2>

                        {/* Audience Targeting */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Target Audience</label>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        value="all"
                                        checked={smsAudience === 'all'}
                                        onChange={(e) => setSmsAudience(e.target.value)}
                                        className="w-4 h-4"
                                    />
                                    <span>All Verifiers (50,000 recipients)</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        value="geographic"
                                        checked={smsAudience === 'geographic'}
                                        onChange={(e) => setSmsAudience(e.target.value)}
                                        className="w-4 h-4"
                                    />
                                    <span>Geographic (Select state)</span>
                                </label>
                                {smsAudience === 'geographic' && (
                                    <select value={smsState} onChange={(e) => setSmsState(e.target.value)} className="input ml-6">
                                        <option value="">Select State</option>
                                        {indianStates.map(state => (
                                            <option key={state} value={state}>{state}</option>
                                        ))}
                                    </select>
                                )}
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        value="custom"
                                        checked={smsAudience === 'custom'}
                                        onChange={(e) => setSmsAudience(e.target.value)}
                                        className="w-4 h-4"
                                    />
                                    <span>Custom (Manual phone numbers)</span>
                                </label>
                            </div>
                        </div>

                        {/* Message Composer */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Message</label>
                            <textarea
                                value={smsMessage}
                                onChange={(e) => setSmsMessage(e.target.value.slice(0, charLimit))}
                                placeholder="Type your SMS message..."
                                className="input min-h-24"
                            />
                            <div className="flex items-center justify-between mt-1">
                                <span className={`text-sm ${charCount > charLimit - 20 ? 'text-status-high' : 'text-text-tertiary dark:text-dark-text-tertiary'}`}>
                                    {charCount} / {charLimit} characters
                                </span>
                            </div>
                        </div>

                        {/* Language & Schedule */}
                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="block text-sm font-medium mb-2">Language</label>
                                <select value={smsLanguage} onChange={(e) => setSmsLanguage(e.target.value)} className="input">
                                    <option value="english">English</option>
                                    <option value="hindi">Hindi</option>
                                    <option value="tamil">Tamil</option>
                                    <option value="bengali">Bengali</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Schedule</label>
                                <select value={smsSchedule} onChange={(e) => setSmsSchedule(e.target.value)} className="input">
                                    <option value="now">Send Immediately</option>
                                    <option value="schedule">Schedule for Later</option>
                                </select>
                            </div>
                        </div>

                        {/* Cost Calculator */}
                        <div className="p-3 bg-surface dark:bg-dark-background rounded-lg flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <DollarSign size={20} className="text-status-low" />
                                <span className="font-medium">Estimated Cost</span>
                            </div>
                            <span className="text-lg font-bold">₹{estimatedCost.toLocaleString()}</span>
                        </div>

                        <Button variant="primary" onClick={handleSendSMS} className="w-full">
                            <Send size={18} className="mr-2" />
                            Send SMS Alert
                        </Button>
                    </div>
                )}

                {/* Social Post Tab */}
                {activeTab === 'social' && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Social Media Post</h2>

                        {/* Platform Selection */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Select Platforms</label>
                            <div className="grid grid-cols-2 gap-2">
                                {Object.entries(socialPlatforms).map(([platform, checked]) => (
                                    <label key={platform} className="flex items-center gap-2 p-2 border border-border dark:border-dark-border rounded-lg cursor-pointer hover:bg-surface dark:hover:bg-dark-background">
                                        <input
                                            type="checkbox"
                                            checked={checked}
                                            onChange={(e) => setSocialPlatforms({ ...socialPlatforms, [platform]: e.target.checked })}
                                            className="w-4 h-4"
                                        />
                                        <span className="capitalize">{platform}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Caption */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Caption</label>
                            <textarea
                                value={socialCaption}
                                onChange={(e) => setSocialCaption(e.target.value)}
                                placeholder="AI-generated caption (editable)..."
                                className="input min-h-32"
                            />
                            <Button variant="secondary" size="sm" className="mt-2">
                                Generate AI Caption
                            </Button>
                        </div>

                        {/* Language */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Language</label>
                            <select value={socialLanguage} onChange={(e) => setSocialLanguage(e.target.value)} className="input">
                                <option value="english">English</option>
                                <option value="hindi">Hindi</option>
                                <option value="multilingual">Multi-lingual</option>
                            </select>
                        </div>

                        {/* Image Preview */}
                        <div className="p-4 border-2 border-dashed border-border dark:border-dark-border rounded-lg text-center">
                            <p className="text-text-secondary dark:text-dark-text-secondary">
                                Auto-generated image card preview will appear here
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="secondary" className="flex-1">
                                <Calendar size={18} className="mr-2" />
                                Schedule Post
                            </Button>
                            <Button variant="primary" onClick={handlePublishSocial} className="flex-1">
                                <Share2 size={18} className="mr-2" />
                                Publish Now
                            </Button>
                        </div>
                    </div>
                )}

                {/* Email Campaign Tab */}
                {activeTab === 'email' && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Email Campaign</h2>

                        {/* Subject */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Subject Line</label>
                            <input
                                type="text"
                                value={emailSubject}
                                onChange={(e) => setEmailSubject(e.target.value)}
                                placeholder="Enter email subject..."
                                className="input"
                            />
                        </div>

                        {/* Body */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Email Body</label>
                            <textarea
                                value={emailBody}
                                onChange={(e) => setEmailBody(e.target.value)}
                                placeholder="Compose your email..."
                                className="input min-h-48"
                            />
                        </div>

                        {/* Recipient Count */}
                        <div className="p-3 bg-surface dark:bg-dark-background rounded-lg">
                            <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                Recipients: <span className="font-semibold text-text-primary dark:text-dark-text-primary">12,450 subscribers</span>
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <Button variant="secondary">Send Test Email</Button>
                            <Button variant="secondary">
                                <Calendar size={18} className="mr-2" />
                                Schedule
                            </Button>
                            <Button variant="primary" onClick={handleSendEmail} className="flex-1">
                                <Mail size={18} className="mr-2" />
                                Send Campaign
                            </Button>
                        </div>
                    </div>
                )}

                {/* Press Release Tab */}
                {activeTab === 'press' && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Press Release</h2>

                        <Button variant="secondary" size="sm">
                            Generate AI Press Release
                        </Button>

                        {/* Press Release Editor */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Press Release Content</label>
                            <textarea
                                value={pressRelease}
                                onChange={(e) => setPressRelease(e.target.value)}
                                placeholder="AI-generated press release will appear here (editable)..."
                                className="input min-h-96 font-serif"
                            />
                        </div>

                        <div className="flex gap-2">
                            <Button variant="secondary">Save as Draft</Button>
                            <Button variant="primary" onClick={handleDownloadPress} className="flex-1">
                                <FileText size={18} className="mr-2" />
                                Download as PDF
                            </Button>
                        </div>
                    </div>
                )}

                {/* Alert Agencies Tab */}
                {activeTab === 'agencies' && (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">Alert Other Agencies</h2>

                        {/* Agency Selection */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Select Agencies to Notify</label>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2 p-3 border border-border dark:border-dark-border rounded-lg cursor-pointer hover:bg-surface dark:hover:bg-dark-background">
                                    <input
                                        type="checkbox"
                                        checked={selectedAgencies.health}
                                        onChange={(e) => setSelectedAgencies({ ...selectedAgencies, health: e.target.checked })}
                                        className="w-4 h-4"
                                    />
                                    <div>
                                        <p className="font-medium">Ministry of Health</p>
                                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                            For health-related misinformation
                                        </p>
                                    </div>
                                </label>
                                <label className="flex items-center gap-2 p-3 border border-border dark:border-dark-border rounded-lg cursor-pointer hover:bg-surface dark:hover:bg-dark-background">
                                    <input
                                        type="checkbox"
                                        checked={selectedAgencies.disaster}
                                        onChange={(e) => setSelectedAgencies({ ...selectedAgencies, disaster: e.target.checked })}
                                        className="w-4 h-4"
                                    />
                                    <div>
                                        <p className="font-medium">Disaster Management Authority</p>
                                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                            For disaster and emergency alerts
                                        </p>
                                    </div>
                                </label>
                                <label className="flex items-center gap-2 p-3 border border-border dark:border-dark-border rounded-lg cursor-pointer hover:bg-surface dark:hover:bg-dark-background">
                                    <input
                                        type="checkbox"
                                        checked={selectedAgencies.police}
                                        onChange={(e) => setSelectedAgencies({ ...selectedAgencies, police: e.target.checked })}
                                        className="w-4 h-4"
                                    />
                                    <div>
                                        <p className="font-medium">Police & Law Enforcement</p>
                                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                            For security-related concerns
                                        </p>
                                    </div>
                                </label>
                                <label className="flex items-center gap-2 p-3 border border-border dark:border-dark-border rounded-lg cursor-pointer hover:bg-surface dark:hover:bg-dark-background">
                                    <input
                                        type="checkbox"
                                        checked={selectedAgencies.information}
                                        onChange={(e) => setSelectedAgencies({ ...selectedAgencies, information: e.target.checked })}
                                        className="w-4 h-4"
                                    />
                                    <div>
                                        <p className="font-medium">Ministry of Information & Broadcasting</p>
                                        <p className="text-sm text-text-secondary dark:text-dark-text-secondary">
                                            For media coordination
                                        </p>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Urgency Level */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Urgency Level</label>
                            <select className="input">
                                <option value="critical">Critical - Immediate Action Required</option>
                                <option value="high">High - Action within 24 hours</option>
                                <option value="medium">Medium - Action within 72 hours</option>
                                <option value="low">Low - For Information Only</option>
                            </select>
                        </div>

                        {/* Custom Message */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Additional Message</label>
                            <textarea
                                placeholder="Add any additional context or instructions..."
                                className="input min-h-24"
                            />
                        </div>

                        <Button variant="primary" onClick={handleAlertAgencies} className="w-full">
                            <Bell size={18} className="mr-2" />
                            Send Alert to Selected Agencies
                        </Button>
                    </div>
                )}
            </Card>

            {/* Confirmation Modal */}
            <Modal
                isOpen={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                title={`Confirm ${confirmAction}`}
                onConfirm={handleConfirm}
                confirmText="Confirm & Send"
                confirmVariant="primary"
            >
                <div className="space-y-3">
                    <p className="text-sm">
                        Are you sure you want to send this {confirmAction.toLowerCase()}?
                    </p>
                    <div className="p-3 bg-surface dark:bg-dark-background rounded-lg">
                        <p className="text-sm font-medium mb-1">Action Summary:</p>
                        <ul className="text-sm space-y-0.5 text-text-secondary dark:text-dark-text-secondary">
                            <li>• Type: {confirmAction}</li>
                            <li>• This action cannot be undone</li>
                            <li>• Recipients will be notified immediately</li>
                        </ul>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default ResponseTools;
