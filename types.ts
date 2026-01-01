
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export interface ModelCardProps {
  title: string;
  description: string;
  image: string;
  tag?: string;
  href: string;
}

export interface ToolItem {
  id: string;
  title: string;
  image: string;
  category: 'image' | 'video' | 'effect';
  href: string;
}

export interface ValueProp {
  title: string;
  description: string;
  icon: React.ReactNode;
}
