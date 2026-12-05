import React from 'react';
import {
  Code2,
  Building2,
  ShoppingBag,
  LayoutTemplate,
  Atom,
  Server,
  Layers,
  Database,
  AppWindow,
  Palette,
  RefreshCw,
  ShieldCheck,
  SearchCheck,
  PlugZap,
  Globe,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  Building2,
  ShoppingBag,
  LayoutTemplate,
  Atom,
  Server,
  Layers,
  Database,
  AppWindow,
  Palette,
  RefreshCw,
  ShieldCheck,
  SearchCheck,
  PlugZap,
  Globe,
};

export default function IconResolver({ name, className = 'h-6 w-6' }) {
  const Icon = ICON_MAP[name] || Code2;
  return <Icon className={className} />;
}

