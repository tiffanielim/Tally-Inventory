'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const navItems = [
    {
      href: '/materials',
      label: 'Materials',
      icon: { default: '/icons/Materials Icon.png', active: '/icons/Materials Icon bold.png' },
      id: 'materials'
    },
    {
      href: '/products',
      label: 'Products',
      icon: { default: '/icons/Products Icon.png', active: '/icons/Products Icon bold.png' },
      id: 'products'
    },
    {
      href: '/fulfillment',
      label: 'Fulfillment',
      icon: { default: '/icons/Fulfillment Icon.png', active: '/icons/Fulfillment Icon bold.png' },
      id: 'fulfillment'
    },
    {
      href: '/integrations',
      label: 'Integrations',
      icon: { default: '/icons/Integrations Icon.png', active: '/icons/Integrations Icon bold.png' },
      id: 'integrations'
    },
  ];

  return (
    <div className={`bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>

      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center space-x-2 rounded hover:bg-gray-100 p-1"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >

            <img
              src="/icons/Tally Icon.png"
              alt="Tally logo"
              className={`object-contain ${isCollapsed ? 'w-6 h-6' : 'w-7 h-7'}`}
            />
            {/* only when expanded */}
            {!isCollapsed && (
              <div className="text-lg font-medium text-[#444EAA]">Tally</div>
            )}
          </button>
        </div>
      </div>


      {/* navigation! */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={[
                    "flex items-center rounded-lg transition-colors h-9 px-2",
                    isActive
                      ? "bg-[#F3F4FC] text-gray-800 border border-[#DADCEE]"
                      : "text-gray-600 hover:bg-gray-100"
                  ].join(' ')}
                >
                  <img
                    src={isActive ? item.icon.active : item.icon.default}
                    alt={`${item.label} icon`}
                    className={`object-contain ${isCollapsed ? 'w-8 h-8' : 'w-5 h-5'}`}
                  />
                  {!isCollapsed && (
                    <span className="ml-2.5 font-medium">{item.label}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* logot button */}
      <div className="px-4 pb-2">
        <button
          className={[
            "w-full flex items-center rounded-lg transition-colors",
            "h-9 px-2 text-red-600 hover:bg-red-50"
          ].join(' ')}
        >
          <img
            src="/icons/Logout icon.png"
            alt=""
            className="w-9 h-9 object-contain"
          />
          {!isCollapsed && <span className="ml-2.5 font-small text-[#A51818]">Logout</span>}
        </button>
      </div>

      {/* Profile section */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          {/* pfp */}
          <div className="w-9 h-9 rounded-full overflow-hidden bg-gray-200">
            <img
              src="/icons/avatar.png"
              alt="Profile avatar"
              className="w-full h-full object-cover"
            />
          </div>

          {!isCollapsed && (
            <div className="ml-3 flex-1">
              <div className="text-sm font-medium text-gray-900">Don’t Ruin It</div>
              <div className="text-xs text-gray-500">Pro Crafter</div>
            </div>
          )}

          {!isCollapsed && (
            <img
              src="/icons/dots.png"
              alt=""
              className="w-4 h-1 opacity-70"
            />
          )}
        </div>
      </div>
    </div>
  );
}