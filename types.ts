
import React from 'react';

export enum AppID {
  VAULT = 'vault',
  STRATEGY = 'strategy',
  CREATIVE = 'creative',
  MEDIA = 'media',
  ANALYTICS = 'analytics',
  PR = 'pr',
  PROJECT = 'project',
  SETTINGS = 'settings',
  TERMINAL = 'terminal'
}

export enum AppPhase {
  BOOT = 'boot',
  LOGIN = 'login',
  DESKTOP = 'desktop',
  LOCKED = 'locked'
}

export interface Workspace {
  id: string;
  name: string;
  type: string;
  icon: React.ReactNode; // Updated from string to ReactNode for SVG icons
  status: 'active' | 'locked' | 'maintenance';
}

export interface WindowState {
  id: AppID;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface VaultFile {
  id: string;
  name: string;
  type: 'pdf' | 'doc' | 'xls' | 'img';
  category: 'Business' | 'Market' | 'Brand' | 'Creative';
  uploadDate: string;
  uploadedBy: string;
  tags: string[];
  status: 'analyzed' | 'processing' | 'pending';
  insights?: string[];
}

export interface StrategyStep {
  id: number;
  title: string;
  purpose: string;
  inputs: string[];
  aiOutputTitle: string;
  aiOutputContent: string | Record<string, any>; // JSON structure or text
  nextStep: string;
  status: 'locked' | 'active' | 'completed';
}

export const MOCK_USER = {
  name: "Alex Strategist",
  role: "Senior Brand Manager",
  avatar: "https://picsum.photos/200/200"
};