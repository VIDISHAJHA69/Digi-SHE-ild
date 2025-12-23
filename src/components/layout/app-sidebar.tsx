'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { AppLogo } from '@/components/icons';
import {
  Home,
  LayoutDashboard,
  FileText,
  ShieldCheck,
  MessageSquareHeart,
  FolderLock,
  Gavel,
  HeartPulse,
} from 'lucide-react';

const menuItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/reporting', label: 'Report Incident', icon: FileText },
  { href: '/she-guard', label: 'She-Guard', icon: ShieldCheck },
  { href: '/chat', label: 'Chat with Sakhi', icon: MessageSquareHeart },
  { href: '/evidence-vault', label: 'Evidence Vault', icon: FolderLock },
  { href: '/legal-guidance', label: 'Legal Guidance', icon: Gavel },
  { href: '/wellness', label: 'Mental Health', icon: HeartPulse },
];

export default function AppSidebar() {
  const pathname = usePathname();

  const isHome = pathname === '/';
  const isDashboard = pathname === '/dashboard';
  const isActive = (href: string) => {
    if (href === '/') return isHome;
    if (href === '/dashboard') return isDashboard;
    return pathname.startsWith(href) && href !== '/';
  }

  return (
    <>
      <SidebarHeader className="border-b border-sidebar-border p-4">
        <Link href="/" className="flex items-center gap-2.5">
          <AppLogo className="h-7 w-7 text-primary" />
          <h1 className="text-xl font-bold tracking-tight">Digi SHE-ild</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={item.href === '/' ? pathname === '/' : pathname.startsWith(item.href) && item.href !== '/'}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
