'use client';

import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Upload, FileText, Settings } from 'lucide-react';
import Dock from '@/components/dock/Dock';

const navItems = [
  { icon: <LayoutDashboard size={20} />, label: 'Dashboard', href: '/' },
  { icon: <Upload size={20} />, label: 'Upload', href: '/upload' },
  { icon: <FileText size={20} />, label: 'Reports', href: '/reports' },
  { icon: <Settings size={20} />, label: 'Settings', href: '/settings' },
];

export function DockNav() {
  const pathname = usePathname();
  const router = useRouter();

  const items = navItems.map(item => ({
    icon: item.icon,
    label: item.label,
    onClick: () => router.push(item.href),
    className: pathname === item.href ? 'active-dock-item' : '',
  }));

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center">
      <Dock
        items={items}
        panelHeight={80}
        baseItemSize={56}
        magnification={80}
        distance={200}
        dockHeight={280}
      />
    </div>
  );
}
