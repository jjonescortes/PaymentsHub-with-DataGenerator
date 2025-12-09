import React, { useState } from 'react';

// Image asset URLs for logo - these are hosted remotely and expire after 7 days
const img5 = "https://www.figma.com/api/mcp/asset/0ee13ff1-8cd0-44ed-a6fa-d082b9425867";
const img6 = "https://www.figma.com/api/mcp/asset/251a6c28-f211-423f-b1ea-36f5c5525c1c";
const img7 = "https://www.figma.com/api/mcp/asset/e583c197-bd85-4a25-b789-0c1a73d272c1";
const img8 = "https://www.figma.com/api/mcp/asset/d92af3f0-5004-49a3-b16b-8f2e0406f693";
const img9 = "https://www.figma.com/api/mcp/asset/18af47c2-a7f5-45d8-98c2-56d971a1014e";
const img10 = "https://www.figma.com/api/mcp/asset/aa5cf291-d291-4034-9dd5-e1efdf811ef4";
const img11 = "https://www.figma.com/api/mcp/asset/2c115d6e-4975-4376-ae2a-42c1dc36f8db";
const img12 = "https://www.figma.com/api/mcp/asset/70890930-3453-4e39-a651-28f5ecf3efa3";

// Payments icon component
function PaymentsIcon({ className }: { className?: string }) {
  return (
    <div className={className}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <rect x="2" y="5" width="14" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <path d="M2 8H16" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <circle cx="5" cy="11" r="0.75" fill="currentColor" className="text-white"/>
      </svg>
    </div>
  );
}

type NavIconProps = {
  className?: string;
  icon?: "Admin" | "Analytics" | "App Management" | "Configuration" | "Customers" | "Integrations" | "Rev Rec" | "Environment" | "Compass" | "AI Answers";
};

function NavIcon({ className, icon = "Admin" }: NavIconProps) {
  const iconMap: Record<string, JSX.Element> = {
    "Admin": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <path d="M9 2L10 6L14 7L10 8L9 12L8 8L4 7L8 6L9 2Z" fill="currentColor" className="text-white"/>
        <circle cx="5" cy="5" r="1" fill="currentColor" className="text-white"/>
        <circle cx="13" cy="5" r="1" fill="currentColor" className="text-white"/>
      </svg>
    ),
    "Analytics": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <path d="M3 14V10M9 14V4M15 14V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-white"/>
      </svg>
    ),
    "Customers": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <circle cx="9" cy="6" r="3" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <path d="M3 15C3 12.2386 5.68629 10 9 10C12.3137 10 15 12.2386 15 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-white"/>
      </svg>
    ),
    "Configuration": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <path d="M9 11.5C10.3807 11.5 11.5 10.3807 11.5 9C11.5 7.61929 10.3807 6.5 9 6.5C7.61929 6.5 6.5 7.61929 6.5 9C6.5 10.3807 7.61929 11.5 9 11.5Z" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <path d="M14.5 9C14.5 9.55 14.45 10.05 14.35 10.55L16.2 12.05L14.7 14.55L12.5 13.65C11.85 14.25 11.1 14.7 10.25 14.95L9.75 17.25H6.75L6.25 14.95C5.4 14.7 4.65 14.25 4 13.65L1.8 14.55L0.3 12.05L2.15 10.55C2.05 10.05 2 9.55 2 9C2 8.45 2.05 7.95 2.15 7.45L0.3 5.95L1.8 3.45L4 4.35C4.65 3.75 5.4 3.3 6.25 3.05L6.75 0.75H9.75L10.25 3.05C11.1 3.3 11.85 3.75 12.5 4.35L14.7 3.45L16.2 5.95L14.35 7.45C14.45 7.95 14.5 8.45 14.5 9Z" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
      </svg>
    ),
    "App Management": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <rect x="3" y="3" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <rect x="10" y="3" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <rect x="3" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <rect x="10" y="10" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
      </svg>
    ),
    "Integrations": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <path d="M4 9H14M9 4V14M4 4L14 14M14 4L4 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-white"/>
      </svg>
    ),
    "Rev Rec": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <path d="M3 9H15M8 3L3 9L8 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white"/>
      </svg>
    ),
    "Environment": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <path d="M3 9H15M9 3C10.6569 4.65685 11.5 6.82843 11.5 9C11.5 11.1716 10.6569 13.3431 9 15C7.34315 13.3431 6.5 11.1716 6.5 9C6.5 6.82843 7.34315 4.65685 9 3Z" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
      </svg>
    ),
    "Compass": (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="w-full h-full">
        <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" className="text-white"/>
        <path d="M11 7L7 11L7 7L11 7Z" fill="currentColor" className="text-white"/>
      </svg>
    ),
  };

  return (
    <div className={className}>
      {iconMap[icon] || iconMap["Admin"]}
    </div>
  );
}

type SubmenuExpandableProps = {
  className?: string;
  expanded?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
};

function SubmenuExpandable({ className, expanded = false, onClick }: SubmenuExpandableProps) {
  return (
    <button
      onClick={onClick}
      className="hover:opacity-80 transition-opacity"
      type="button"
    >
      <div className={className}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`w-full h-full transition-transform ${expanded ? 'rotate-90' : ''}`}>
          <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white"/>
        </svg>
      </div>
    </button>
  );
}

type NavSiteSelectorMenuProps = {
  onSiteSelect?: (site: string) => void;
};

function NavSiteSelectorMenu({ onSiteSelect }: NavSiteSelectorMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSite, setSelectedSite] = useState("Site Name");
  
  const handleSiteSelect = (site: string) => {
    setSelectedSite(site);
    setIsOpen(false);
    onSiteSelect?.(site);
  };

  return (
    <div className="relative w-full">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-[var(--background,#0d0d0b)] border border-[var(--siteselector/border,#55534d)] border-solid rounded-[4px] hover:border-[#6d6961] transition-colors flex items-center pl-0 pr-[8px] py-0"
      >
        <div className="flex-1 px-[12px] py-[6px]">
          <p className="text-[13px] text-white whitespace-nowrap">{selectedSite}</p>
        </div>
        <div className="shrink-0 size-[16px]">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={`w-full h-full transition-transform ${isOpen ? 'rotate-180' : ''}`}>
            <path d="M4 6L8 10L12 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[#ccc9b8]"/>
          </svg>
        </div>
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-[var(--background,#0d0d0b)] border border-[var(--siteselector/border,#55534d)] border-solid rounded-[4px] z-10 shadow-lg">
          {["Site Name", "Site 2", "Site 3", "Site 4"].map((site) => (
            <button
              key={site}
              onClick={() => handleSiteSelect(site)}
              className="w-full px-[12px] py-[8px] text-left text-white text-[13px] hover:bg-[#1a1a17] transition-colors border-b border-[var(--siteselector/border,#55534d)] last:border-b-0"
            >
              {site}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function SidebarNav() {
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({
    payments: false,
  });
  const [activeNav, setActiveNav] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  const toggleExpanded = (key: string) => {
    setExpandedItems(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleNavItemClick = (item: string) => {
    setActiveNav(item);
  };

  return (
    <div className="bg-[var(--background,#0d0d0b)] relative w-[220px] h-full" data-name="Sidebar Nav" data-node-id="9410:7082">
      <div className="absolute content-stretch flex flex-col items-start left-0 top-[82px] w-[220px]" data-name="Contents" data-node-id="9410:7083">
        <div className="content-stretch flex flex-col h-[34px] items-center px-[15px] py-0 relative shrink-0 w-full" data-name="Site Selector" data-node-id="9410:7084">
          <NavSiteSelectorMenu />
        </div>
        <div className="flex flex-col gap-[var(--spacing-0,0px)] items-start pb-[var(--spacing-0,0px)] pt-[var(--spacing-3,8px)] px-[var(--spacing-0,0px)] relative shrink-0 w-full" data-name=".Nav / Sections" data-node-id="9410:8718">
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - AI Answers" data-node-id="9410:8719">
            <button
              onClick={() => handleNavItemClick('ai-answers')}
              onMouseEnter={() => setHoveredNav('ai-answers')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'ai-answers' ? 'bg-[#1a1a17]' : hoveredNav === 'ai-answers' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <div className="shrink-0 size-[18px]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="w-full h-full">
                  <path d="M8 1.5L9.5 5.5L13.5 7L9.5 8.5L8 12.5L6.5 8.5L2.5 7L6.5 5.5L8 1.5Z" fill="currentColor" className="text-white"/>
                  <circle cx="3" cy="4" r="1" fill="currentColor" className="text-white"/>
                  <circle cx="13" cy="4" r="1" fill="currentColor" className="text-white"/>
                </svg>
              </div>
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                AI Answers
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Customers" data-node-id="9410:8720">
            <button
              onClick={() => handleNavItemClick('customers')}
              onMouseEnter={() => setHoveredNav('customers')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'customers' ? 'bg-[#1a1a17]' : hoveredNav === 'customers' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" icon="Customers" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Customers
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Customers" data-node-id="9410:8721">
            <button
              onClick={() => handleNavItemClick('compass')}
              onMouseEnter={() => setHoveredNav('compass')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'compass' ? 'bg-[#1a1a17]' : hoveredNav === 'compass' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" icon="Compass" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Compass
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Analytics" data-node-id="9410:8722">
            <button
              onClick={() => handleNavItemClick('analytics')}
              onMouseEnter={() => setHoveredNav('analytics')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'analytics' ? 'bg-[#1a1a17]' : hoveredNav === 'analytics' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" icon="Analytics" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Analytics
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Analytics" data-node-id="9410:10178">
            <button
              onClick={() => toggleExpanded('payments')}
              onMouseEnter={() => setHoveredNav('payments')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'payments' ? 'bg-[#1a1a17]' : hoveredNav === 'payments' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <PaymentsIcon className="shrink-0 size-[18px]" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Payments
              </p>
            </button>
            {expandedItems['payments'] && (
              <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col items-start relative shrink-0 w-full animate-in fade-in duration-200" data-name=".Nav / Section Links" data-node-id="9411:10713">
                <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start px-[var(--spacing-0,0px)] py-[var(--spacing-3,8px)] relative shrink-0" data-name=".Nav / Section Items" data-node-id="9411:10714">
                  <button
                    onClick={() => handleNavItemClick('payments-hub')}
                    onMouseEnter={() => setHoveredNav('payments-hub')}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`flex items-center gap-[8px] h-[28px] shrink-0 w-full transition-colors rounded-[4px] px-[16px] ${activeNav === 'payments-hub' ? 'bg-[#1a1a17]' : hoveredNav === 'payments-hub' ? 'bg-[#0f0f0d]' : ''}`}
                    data-name=".Nav / Page Link"
                  >
                    <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-xs,19px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap">
                      Payments Hub
                    </p>
                  </button>
                  <div className="content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start min-h-[28px] relative shrink-0" data-name=".Submenu" data-node-id="9411:10718">
                    <button
                      onClick={() => toggleExpanded('payments-analytics')}
                      onMouseEnter={() => setHoveredNav('payments-analytics')}
                      onMouseLeave={() => setHoveredNav(null)}
                      className={`flex items-center px-[var(--spacing-5,16px)] py-0 relative rounded-[var(--radius-2,4px)] shrink-0 w-full transition-colors ${activeNav === 'payments-analytics' ? 'bg-[#1a1a17]' : hoveredNav === 'payments-analytics' ? 'bg-[#0f0f0d]' : ''}`}
                      data-name=".Submenu / Link"
                    >
                      <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px pl-[var(--spacing-2,4px)] pr-[var(--spacing-3,8px)] py-[var(--spacing-2,4px)] relative rounded-[var(--radius-2,4px)] shrink-0" data-name="Link" data-node-id="I9411:10718;5599:3738;6868:51268">
                        <SubmenuExpandable className="relative shrink-0 size-[16px]" expanded={expandedItems['payments-analytics']} onClick={(e) => {
                          e.stopPropagation();
                          toggleExpanded('payments-analytics');
                        }} />
                        <p className="flex-[1_0_0] font-['FT_Polar_Trim:Regular',sans-serif] leading-[19px] min-h-px min-w-px not-italic relative shrink-0 text-[12px] text-[color:var(--text,#ffffff)] whitespace-pre-wrap" data-node-id="I9411:10718;5599:3738;5599:3720">
                          Payments Analytics
                        </p>
                      </div>
                    </button>
                    {expandedItems['payments-analytics'] && (
                      <div className="w-full pl-[8px] animate-in fade-in duration-200">
                        <button
                          onClick={() => handleNavItemClick('payments-analytics-sub')}
                          onMouseEnter={() => setHoveredNav('payments-analytics-sub')}
                          onMouseLeave={() => setHoveredNav(null)}
                          className={`content-stretch flex items-center min-h-[24px] px-[16px] py-0 relative shrink-0 w-full transition-colors rounded-[4px] text-[11px] ${activeNav === 'payments-analytics-sub' ? 'bg-[#1a1a17]' : hoveredNav === 'payments-analytics-sub' ? 'bg-[#0f0f0d]' : ''}`}
                        >
                          <p className="text-[color:var(--text,#ffffff)] whitespace-pre-wrap">View Reports</p>
                        </button>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => handleNavItemClick('payment-gateways')}
                    onMouseEnter={() => setHoveredNav('payment-gateways')}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`flex items-center gap-[8px] h-[28px] shrink-0 w-full transition-colors rounded-[4px] px-[16px] ${activeNav === 'payment-gateways' ? 'bg-[#1a1a17]' : hoveredNav === 'payment-gateways' ? 'bg-[#0f0f0d]' : ''}`}
                    data-name=".Nav / Page Link"
                  >
                    <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-xs,19px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap">
                      Payment Gateways
                    </p>
                  </button>
                  <button
                    onClick={() => handleNavItemClick('apple-pay')}
                    onMouseEnter={() => setHoveredNav('apple-pay')}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`flex items-center gap-[8px] h-[28px] shrink-0 w-full transition-colors rounded-[4px] px-[16px] ${activeNav === 'apple-pay' ? 'bg-[#1a1a17]' : hoveredNav === 'apple-pay' ? 'bg-[#0f0f0d]' : ''}`}
                    data-name=".Nav / Page Link"
                  >
                    <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-xs,19px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap">
                      Apple Pay
                    </p>
                  </button>
                  <button
                    onClick={() => handleNavItemClick('settings')}
                    onMouseEnter={() => setHoveredNav('settings')}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`flex items-center gap-[8px] h-[28px] shrink-0 w-full transition-colors rounded-[4px] px-[16px] ${activeNav === 'settings' ? 'bg-[#1a1a17]' : hoveredNav === 'settings' ? 'bg-[#0f0f0d]' : ''}`}
                    data-name=".Nav / Page Link"
                  >
                    <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-xs,19px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap">
                      Settings
                    </p>
                  </button>
                  <button
                    onClick={() => handleNavItemClick('invoice-settings')}
                    onMouseEnter={() => setHoveredNav('invoice-settings')}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`flex items-center gap-[8px] h-[28px] shrink-0 w-full transition-colors rounded-[4px] px-[16px] ${activeNav === 'invoice-settings' ? 'bg-[#1a1a17]' : hoveredNav === 'invoice-settings' ? 'bg-[#0f0f0d]' : ''}`}
                    data-name=".Nav / Page Link"
                  >
                    <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-xs,19px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap">
                      Invoice Settings
                    </p>
                  </button>
                  <button
                    onClick={() => handleNavItemClick('level3-settings')}
                    onMouseEnter={() => setHoveredNav('level3-settings')}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`flex items-center gap-[8px] h-[28px] shrink-0 w-full transition-colors rounded-[4px] px-[16px] ${activeNav === 'level3-settings' ? 'bg-[#1a1a17]' : hoveredNav === 'level3-settings' ? 'bg-[#0f0f0d]' : ''}`}
                    data-name=".Nav / Page Link"
                  >
                    <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-xs,19px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-xs,12px)] whitespace-nowrap">
                      Level III Settings
                    </p>
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Rev Rec" data-node-id="9410:8723">
            <button
              onClick={() => handleNavItemClick('revenue-recognition')}
              onMouseEnter={() => setHoveredNav('revenue-recognition')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'revenue-recognition' ? 'bg-[#1a1a17]' : hoveredNav === 'revenue-recognition' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" icon="Rev Rec" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Revenue Recognition
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Configuration" data-node-id="9410:8724">
            <button
              onClick={() => handleNavItemClick('configuration')}
              onMouseEnter={() => setHoveredNav('configuration')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'configuration' ? 'bg-[#1a1a17]' : hoveredNav === 'configuration' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" icon="Configuration" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Configuration
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - App Management" data-node-id="9410:8725">
            <button
              onClick={() => handleNavItemClick('app-management')}
              onMouseEnter={() => setHoveredNav('app-management')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'app-management' ? 'bg-[#1a1a17]' : hoveredNav === 'app-management' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" icon="App Management" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                App Management
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Integrations" data-node-id="9410:8726">
            <button
              onClick={() => handleNavItemClick('integrations')}
              onMouseEnter={() => setHoveredNav('integrations')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'integrations' ? 'bg-[#1a1a17]' : hoveredNav === 'integrations' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" icon="Integrations" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Integrations
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Admin" data-node-id="9410:8727">
            <button
              onClick={() => handleNavItemClick('admin')}
              onMouseEnter={() => setHoveredNav('admin')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'admin' ? 'bg-[#1a1a17]' : hoveredNav === 'admin' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Admin
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Recurly Admin" data-node-id="9410:8728">
            <button
              onClick={() => handleNavItemClick('recurly-admin')}
              onMouseEnter={() => setHoveredNav('recurly-admin')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'recurly-admin' ? 'bg-[#1a1a17]' : hoveredNav === 'recurly-admin' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Recurly Admin
              </p>
            </button>
          </div>
          <div className="bg-[var(--background,#0d0d0b)] content-stretch flex flex-col gap-[var(--spacing-0,0px)] items-start p-[var(--spacing-0,0px)] relative shrink-0" data-name="Nav Section - Current Environment" data-node-id="9410:8729">
            <button
              onClick={() => handleNavItemClick('environment')}
              onMouseEnter={() => setHoveredNav('environment')}
              onMouseLeave={() => setHoveredNav(null)}
              className={`flex items-center gap-[8px] h-[45px] shrink-0 w-full transition-colors rounded-[4px] px-[12px] ${activeNav === 'environment' ? 'bg-[#1a1a17]' : hoveredNav === 'environment' ? 'bg-[#0f0f0d]' : ''}`}
              data-name=".Nav / Section Header"
            >
              <NavIcon className="shrink-0 size-[18px]" icon="Environment" />
              <p className="font-[family-name:var(--font-family-sans-serif,'FT_Polar_Trim:Regular',sans-serif)] font-[var(--font-weight-normal,normal)] leading-[var(--line-height-s,20px)] text-[color:var(--text,#ffffff)] text-[length:var(--font-size-s,13px)] whitespace-nowrap">
                Current Environment
              </p>
            </button>
          </div>
        </div>
      </div>
      <div className="absolute h-[28px] left-[calc(50%+0.4px)] overflow-clip top-[32px] translate-x-[-50%] w-[130.797px]" data-name="Logo / Brandmark" data-node-id="9410:7091">
        <div className="absolute h-[26.001px] left-[35.01px] top-[2px] w-[95.785px]" data-name="Logo / Wordmark" data-node-id="I9410:7091;6861:15194">
          <div className="absolute bottom-[22.62%] left-0 right-[82.96%] top-[3.8%]" data-name="Vector" data-node-id="I9410:7091;6861:15194;6861:15166">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 215, 6, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img5} />
            </div>
          </div>
          <div className="absolute inset-[22.62%_68.62%_22.62%_16.97%]" data-name="Vector" data-node-id="I9410:7091;6861:15194;6861:15167">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 215, 6, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img6} />
            </div>
          </div>
          <div className="absolute inset-[22.62%_52.58%_22.62%_32.78%]" data-name="Vector" data-node-id="I9410:7091;6861:15194;6861:15168">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 215, 6, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img7} />
            </div>
          </div>
          <div className="absolute bottom-0 left-[85.55%] right-0 top-[23.62%]" data-name="Vector" data-node-id="I9410:7091;6861:15194;6861:15169">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 215, 6, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img8} />
            </div>
          </div>
          <div className="absolute bottom-[22.62%] left-[78.95%] right-[13.85%] top-0" data-name="Vector" data-node-id="I9410:7091;6861:15194;6861:15170">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 215, 6, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img9} />
            </div>
          </div>
          <div className="absolute inset-[22.72%_22.85%_23.62%_65.22%]" data-name="Vector" data-node-id="I9410:7091;6861:15194;6861:15171">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 215, 6, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img10} />
            </div>
          </div>
          <div className="absolute inset-[23.62%_37.21%_22.62%_49.15%]" data-name="Vector" data-node-id="I9410:7091;6861:15194;6861:15172">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 215, 6, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img11} />
            </div>
          </div>
        </div>
        <div className="absolute left-[-1.24px] overflow-clip size-[10.656px] top-[-0.04px]" data-name="Logo / Symbol" data-node-id="I9410:7091;6861:15284">
          <div className="absolute bottom-0 left-[4.48%] right-[4.48%] top-0" data-name="Vector" data-node-id="I9410:7091;6861:15284;6860:7558">
            <div className="absolute inset-0" style={{ "--fill-0": "rgba(255, 215, 6, 1)" } as React.CSSProperties}>
              <img alt="" className="block max-w-none size-full" src={img12} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
