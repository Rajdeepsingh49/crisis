import { useState, useEffect } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, MessageSquare, Database, BarChart2, ShieldAlert, Menu, X, Sun, Moon, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Button } from './Button';
import { CrisisCopilot } from './CrisisCopilot';

export const Layout = () => {
    const { isDark, toggleTheme } = useTheme();
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    const navItems = [
        { to: '/', icon: LayoutDashboard, label: 'Overview' },
        { to: '/topics', icon: MessageSquare, label: 'All Topics' },
        { to: '/raw-data', icon: Database, label: 'Raw Data' },
        { to: '/analytics', icon: BarChart2, label: 'Analytics' },
        { to: '/response-tools', icon: ShieldAlert, label: 'Response Tools' }
    ];

    const toggleSidebar = () => setIsSidebarCollapsed(!isSidebarCollapsed);
    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    return (
        <div className="min-h-screen bg-background dark:bg-dark-background text-text-primary dark:text-dark-text-primary transition-colors duration-200 flex">
            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsMobileMenuOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed lg:sticky top-0 left-0 z-50 h-screen
                    bg-surface dark:bg-dark-surface border-r border-border dark:border-dark-border
                    transition-all duration-300 ease-in-out overflow-x-hidden
                    ${isSidebarCollapsed ? 'w-20' : 'w-64'}
                    ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                `}
            >
                <div className="flex flex-col h-full">
                    {/* Logo Section */}
                    <div className={`p-5 flex items-center ${isSidebarCollapsed ? 'justify-center' : 'justify-between'}`}>
                        {!isSidebarCollapsed && (
                            <div className="flex flex-col">
                                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-status-low to-status-monitoring bg-clip-text text-transparent">
                                    CrisisGuard
                                </h1>
                            </div>
                        )}
                        {isSidebarCollapsed && (
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-status-low to-status-monitoring flex-shrink-0" />
                        )}

                        <button
                            onClick={toggleSidebar}
                            className="hidden lg:flex p-1.5 rounded-lg hover:bg-border dark:hover:bg-dark-border text-text-secondary dark:text-dark-text-secondary transition-colors"
                        >
                            {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                        </button>

                        <button
                            onClick={toggleMobileMenu}
                            className="lg:hidden p-2 rounded-lg hover:bg-border dark:hover:bg-dark-border"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto custom-scrollbar overflow-x-hidden">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                className={({ isActive }) =>
                                    `flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 group relative
                                    ${isActive
                                        ? 'bg-status-low/10 text-status-low font-semibold shadow-sm'
                                        : 'text-text-secondary dark:text-dark-text-secondary hover:bg-border/50 dark:hover:bg-dark-border/50 hover:text-text-primary dark:hover:text-dark-text-primary'
                                    }
                                    ${isSidebarCollapsed ? 'justify-center' : 'gap-3'}
                                `}
                                title={isSidebarCollapsed ? item.label : undefined}
                            >
                                {({ isActive }) => (
                                    <>
                                        <item.icon
                                            size={22}
                                            className={`
                                                transition-transform duration-200 flex-shrink-0
                                                ${isActive ? 'scale-110' : 'group-hover:scale-110'}
                                            `}
                                        />
                                        {!isSidebarCollapsed && (
                                            <span className="truncate">{item.label === 'Response Tools' ? 'Response' : item.label}</span>
                                        )}
                                        {isActive && !isSidebarCollapsed && (
                                            <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-status-low" />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Footer / Theme Toggle */}
                    <div className="p-4 border-t border-border dark:border-dark-border">
                        <button
                            onClick={toggleTheme}
                            className={`
                                w-full flex items-center px-3 py-2.5 rounded-lg
                                text-text-secondary dark:text-dark-text-secondary
                                hover:bg-border/50 dark:hover:bg-dark-border/50
                                transition-all duration-200 group
                                ${isSidebarCollapsed ? 'justify-center' : 'gap-3'}
                            `}
                            title={isSidebarCollapsed ? (isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode') : undefined}
                        >
                            {isDark ? (
                                <Sun size={20} className="group-hover:rotate-90 transition-transform duration-500 text-status-medium flex-shrink-0" />
                            ) : (
                                <Moon size={20} className="group-hover:-rotate-12 transition-transform duration-300 text-status-monitoring flex-shrink-0" />
                            )}
                            {!isSidebarCollapsed && (
                                <span className="font-medium">
                                    {isDark ? 'Light Mode' : 'Dark Mode'}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 min-w-0">
                {/* Mobile Header */}
                <div className="lg:hidden sticky top-0 z-30 bg-background/80 dark:bg-dark-background/80 backdrop-blur-md border-b border-border dark:border-dark-border p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleMobileMenu}
                            className="p-2 -ml-2 rounded-lg hover:bg-surface dark:hover:bg-dark-surface"
                        >
                            <Menu size={24} />
                        </button>
                        <span className="font-bold text-lg">CrisisGuard</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-status-low to-status-monitoring" />
                </div>

                <div className="p-4 md:p-8 max-w-[1600px] mx-auto animate-fade-in">
                    <Outlet />
                </div>
            </main>

            <CrisisCopilot />
        </div>
    );
};
