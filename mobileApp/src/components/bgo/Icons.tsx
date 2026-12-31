import React from 'react';
import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';

import { Colors } from '@/theme/bgo';

type IconProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

export function ChevronLeftIcon({ size = 18, color = Colors.deep, strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M15 18l-6-6 6-6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChevronRightIcon({ size = 16, color = Colors.mutedLight, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 18l6-6-6-6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChevronDownIcon({ size = 14, color = Colors.white, strokeWidth = 2.4 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 9l6 6 6-6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ShoppingCartIcon({ size = 22, color = Colors.white, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.5h7.9a2 2 0 0 0 2-1.6L21 7H6.1"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={10} cy={19.5} r={1.6} fill={color} />
      <Circle cx={17.5} cy={19.5} r={1.6} fill={color} />
    </Svg>
  );
}

export function ScanFrameIcon({ size = 19, color = Colors.inkSoft, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Rect x={8.5} y={8.5} width={7} height={7} rx={1.2} stroke={color} strokeWidth={strokeWidth * 0.85} />
    </Svg>
  );
}

export function BgoBrandMark({ width = 34, height = 28 }: { width?: number; height?: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 44 34" fill="none">
      <Path d="M2 12h9M4 17h7M3 22h8" stroke={Colors.brandLime} strokeWidth={2.6} strokeLinecap="round" />
      <Path
        d="M19 10c0-3.2 2.4-5.5 6-5.5s6 2.3 6 5.5"
        stroke={Colors.brandYellow}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
      <Rect
        x={14}
        y={10}
        width={22}
        height={20}
        rx={5}
        stroke={Colors.brandLime}
        strokeWidth={2.8}
      />
      <Path
        d="M20 19h8l1.6-4.5H20.8"
        stroke={Colors.brandYellow}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={22} cy={23.5} r={1.6} fill={Colors.brandYellow} />
      <Circle cx={28} cy={23.5} r={1.6} fill={Colors.brandYellow} />
    </Svg>
  );
}

export function SunburstBadgeSvg({ size = 86 }: { size?: number }) {
  const spikes = 16;
  const cx = 50;
  const cy = 50;
  const outer = 47;
  const inner = 40;
  let d = '';
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const angle = (Math.PI * i) / spikes;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    d += i === 0 ? `M${x.toFixed(1)},${y.toFixed(1)}` : `L${x.toFixed(1)},${y.toFixed(1)}`;
  }
  d += 'Z';
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Path d={d} fill="#fef3a8" stroke="#f7df6e" strokeWidth={2} />
    </Svg>
  );
}

export function ArrowRightIcon({ size = 14, color = Colors.white, strokeWidth = 2.4 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12h14M13 6l6 6-6 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ArrowLeftIcon({ size = 22, color = Colors.white, strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M19 12H5M11 6l-6 6 6 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function HeartIcon({
  size = 22,
  color = Colors.white,
  strokeWidth = 2,
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 20.5s-7-4.5-9.2-8.7C1.2 8.7 3 5 6.8 5c2.1 0 3.7 1.1 5.2 2.9C13.5 6.1 15.1 5 17.2 5 21 5 22.8 8.7 21.2 11.8 19 16 12 20.5 12 20.5z"
        fill={filled ? color : 'none'}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BasketIcon({ size = 22, color = Colors.greenDark, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 10h16l-1.6 9.2a2 2 0 0 1-2 1.8H7.6a2 2 0 0 1-2-1.8L4 10z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path d="M9 14v3M15 14v3" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function TeaCupIcon({ size = 22, color = Colors.greenDark, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 10h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M16 11h2a2.5 2.5 0 0 1 0 5h-2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <Path d="M8 4.5v2.5M12 3.5v3.5M4 21h14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function BgoBagSpeedIcon({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <Path d="M2 13h5M3 17h4M4 21h4" stroke={Colors.greenEnd} strokeWidth={2.2} strokeLinecap="round" />
      <Path
        d="M13 10a4 4 0 0 1 8 0"
        stroke={Colors.greenDark}
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <Rect x={10} y={10} width={16} height={15} rx={3.5} stroke={Colors.greenDark} strokeWidth={2.2} />
      <Path d="M14 17.5h6l1-3h-6.5" stroke={Colors.greenEnd} strokeWidth={1.8} strokeLinecap="round" />
      <Circle cx={15.5} cy={21} r={1.2} fill={Colors.greenDark} />
      <Circle cx={20} cy={21} r={1.2} fill={Colors.greenDark} />
    </Svg>
  );
}

export function PinIcon({ size = 20, color = Colors.green }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        fill={color}
      />
      <Circle cx={12} cy={9} r={2.6} fill="#ffffff" />
    </Svg>
  );
}

export function PinOutlineIcon({ size = 18, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Circle cx={12} cy={9.5} r={2.5} stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function BellIcon({ size = 21, color = Colors.inkSoft, strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function MenuIcon({ size = 22, color = Colors.inkSoft, strokeWidth = 2.1 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 6h16M4 12h16M4 18h16"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function CloseIcon({ size = 18, color = Colors.inkSoft, strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M18 6L6 18M6 6l12 12"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function SearchIcon({ size = 16, color = Colors.mutedLight, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={11} cy={11} r={7} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M20 20l-3.8-3.8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function MicIcon({ size = 18, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={9} y={3} width={6} height={11} rx={3} fill={color} />
      <Path
        d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function HomeNavIcon({ size = 21, color = Colors.textNav, strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function OrdersNavIcon({ size = 21, color = Colors.textNav, strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 3h9l4 4v14H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM14 3v5h5M8 13h8M8 17h8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function HelpNavIcon({ size = 21, color = Colors.textNav, strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2-2.5 4M12 17h.01"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ProfileNavIcon({ size = 21, color = Colors.textNav, strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={8} r={4} stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M4 21a8 8 0 0 1 16 0"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function GridNavIcon({ size = 21, color = Colors.textNav, strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={4} y={4} width={6.5} height={6.5} rx={1.5} stroke={color} strokeWidth={strokeWidth} />
      <Rect x={13.5} y={4} width={6.5} height={6.5} rx={1.5} stroke={color} strokeWidth={strokeWidth} />
      <Rect x={4} y={13.5} width={6.5} height={6.5} rx={1.5} stroke={color} strokeWidth={strokeWidth} />
      <Rect x={13.5} y={13.5} width={6.5} height={6.5} rx={1.5} stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function IndiaFlagIcon({ width = 20, height = 14 }: { width?: number; height?: number }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 18 12">
      <Rect width={18} height={4} y={0} fill="#FF9933" rx={1} />
      <Rect width={18} height={4} y={4} fill="#FFFFFF" />
      <Rect width={18} height={4} y={8} fill="#138808" rx={1} />
      <Circle cx={9} cy={6} r={1.3} stroke="#000080" strokeWidth={0.5} fill="none" />
      <Circle cx={9} cy={6} r={0.35} fill="#000080" />
    </Svg>
  );
}

export function MailIcon({ size = 28, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={3} y={5} width={18} height={14} rx={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M3.5 7l8.5 6 8.5-6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PhoneIcon({ size = 18, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CheckIcon({ size = 18, color = Colors.white, strokeWidth = 2.6 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 12.5l4.5 4.5L19 7.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PlusIcon({ size = 16, color = Colors.green, strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 5v14M5 12h14" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function CardIcon({ size = 18, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={3} y={5} width={18} height={14} rx={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M3 10h18M7 15h4" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function CartBoxIcon({ size = 18, color = Colors.inkSoft, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={4} y={4} width={16} height={16} rx={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Rect x={9} y={9} width={6} height={6} rx={1} stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function TruckIcon({ size = 18, color = Colors.green, strokeWidth = 1.9 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={2} y={6} width={12} height={10} rx={1.5} stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M14 9h4l3 3.5V16h-7V9z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Circle cx={6.5} cy={17.5} r={2} fill={Colors.white} stroke={color} strokeWidth={strokeWidth} />
      <Circle cx={17.5} cy={17.5} r={2} fill={Colors.white} stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function LogoutIcon({ size = 18, color = Colors.danger, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function DocIcon({ size = 18, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={5} y={3} width={14} height={18} rx={2} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M8.5 8h7M8.5 12h7M8.5 16h5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function ChatBubbleIcon({ size = 24, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path d="M8.5 11h7M8.5 14h4.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function LayersIcon({ size = 18, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3l9 4.5-9 4.5-9-4.5L12 3zM3 12l9 4.5 9-4.5M3 16.5L12 21l9-4.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ImageIcon({ size = 18, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={3} y={4} width={18} height={16} rx={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Circle cx={8.5} cy={9.5} r={1.6} fill={color} />
      <Path
        d="M21 16l-5-5-4 4-3-3-6 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ClockIcon({ size = 14, color = Colors.muted, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M12 7v5l3 2" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function StarIcon({ size = 11, color = '#43b02a' }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.4l2.9 6 6.6.9-4.8 4.6 1.2 6.6L12 17.3 6.1 20.5l1.2-6.6-4.8-4.6 6.6-.9L12 2.4z"
        fill={color}
      />
    </Svg>
  );
}

export function ProfileSilhouetteIcon({ size = 34, color = Colors.white }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={8.2} r={4.2} fill={color} />
      <Path d="M4.2 20.5a7.8 7.8 0 0 1 15.6 0H4.2z" fill={color} />
    </Svg>
  );
}

export function ShoppingBagIcon({ size = 22, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M5 8h14l-1.1 11.2a2 2 0 0 1-2 1.8H8.1a2 2 0 0 1-2-1.8L5 8z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Path
        d="M8.5 8V6.5a3.5 3.5 0 0 1 7 0V8"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function ChatDotsIcon({ size = 22, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 12c0 4-3.6 7-8 7a9.4 9.4 0 0 1-3.3-.6L4 20l1.3-3.7A6.5 6.5 0 0 1 4 12c0-4 3.6-7 8-7s8 3 8 7z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <Circle cx={8.5} cy={12} r={0.9} fill={color} />
      <Circle cx={12} cy={12} r={0.9} fill={color} />
      <Circle cx={15.5} cy={12} r={0.9} fill={color} />
    </Svg>
  );
}

export function WalletIcon({ size = 22, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={3} y={6} width={18} height={13} rx={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M16 12.5h5v3h-5a1.5 1.5 0 0 1 0-3z" stroke={color} strokeWidth={strokeWidth * 0.9} />
      <Path d="M5 6V5a2 2 0 0 1 2-2h9" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function RefundIcon({ size = 21, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 12a8 8 0 1 1 2.4 5.7M4 12V7.5M4 12h4.2"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M10 9.5h4.5M10 12h4M10.5 12l3 4"
        stroke={color}
        strokeWidth={strokeWidth * 0.9}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function GiftBoxIcon({ size = 21, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={4} y={10} width={16} height={10} rx={1.5} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M3 7h18v3H3V7zM12 7v13" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      <Path
        d="M12 7c-1.8 0-3.5-1-3.5-2.3S9.6 3 10.6 3.5 12 5.4 12 7zM12 7c1.8 0 3.5-1 3.5-2.3S14.4 3 13.4 3.5 12 5.4 12 7z"
        stroke={color}
        strokeWidth={strokeWidth * 0.85}
      />
    </Svg>
  );
}

export function UserCircleIcon({ size = 21, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={strokeWidth} />
      <Circle cx={12} cy={9.5} r={2.8} stroke={color} strokeWidth={strokeWidth} />
      <Path
        d="M6.8 18.2a6 6 0 0 1 10.4 0"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
}

export function InfoCircleIcon({ size = 21, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M12 11v5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Circle cx={12} cy={7.8} r={0.9} fill={color} />
    </Svg>
  );
}

export function StarOutlineIcon({ size = 21, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3l2.6 5.4 6 .8-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.4 9.2l6-.8L12 3z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function CardStackIcon({ size = 21, color = Colors.ink, strokeWidth = 1.85 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={3} y={8} width={15} height={11} rx={2} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M3 12h15M7 5h12a2 2 0 0 1 2 2v8" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function ShareIcon({ size = 19, color = Colors.ink, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6M12 15V3M8 7l4-4 4 4"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function ChevronUpIcon({ size = 16, color = Colors.inkSoft, strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M6 15l6-6 6 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function NoReturnBadgeIcon({ size = 38 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <Circle cx={20} cy={20} r={16} stroke="#5d6f7c" strokeWidth={1.6} strokeDasharray="4 2" />
      <Rect x={13} y={13} width={14} height={13} rx={2} stroke="#2a3d4a" strokeWidth={1.6} />
      <Path d="M12 12l16 16" stroke="#2a3d4a" strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M17 22l-2-2 2-2" stroke="#2a3d4a" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function FastDeliveryBadgeIcon({ size = 38 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <Circle cx={20} cy={20} r={16} stroke="#5d6f7c" strokeWidth={1.6} strokeDasharray="4 2" />
      <Circle cx={21} cy={21} r={8} stroke="#2a3d4a" strokeWidth={1.6} />
      <Path d="M10 17h4M8 21h5M10 25h3" stroke="#2a3d4a" strokeWidth={1.5} strokeLinecap="round" />
      <Path d="M22 15.5l-3.2 5.5h2.6l-.8 4.5 3.6-5.5h-2.7l.5-4.5z" fill="#2a3d4a" />
    </Svg>
  );
}

export function MedicalCrossIcon({ size = 21, color = Colors.greenDark, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={3} y={6} width={18} height={15} rx={3} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M9 6V4.5A1.5 1.5 0 0 1 10.5 3h3A1.5 1.5 0 0 1 15 4.5V6" stroke={color} strokeWidth={strokeWidth} />
      <Path d="M12 10v7M8.5 13.5h7" stroke={color} strokeWidth={strokeWidth + 0.3} strokeLinecap="round" />
    </Svg>
  );
}

export function SparkleHomeIcon({ size = 21, color = Colors.greenDark, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14zM5 15l.7 1.8L7.5 17.5l-1.8.7L5 20l-.7-1.8-1.8-.7 1.8-.7L5 15z"
        stroke={color}
        strokeWidth={strokeWidth * 0.85}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function UtensilsIcon({ size = 21, color = Colors.greenDark, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M7 3v7a2.5 2.5 0 0 0 5 0V3M9.5 3v18M16.5 3v18M16.5 3c2.5 1 3.5 3.5 3.5 7h-3.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function ZapIcon({ size = 14, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
        fill={color}
        stroke={color}
        strokeWidth={strokeWidth * 0.4}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function PercentIcon({ size = 18, color = Colors.green, strokeWidth = 2.2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M19 5L5 19" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Circle cx={7.5} cy={7.5} r={2.5} stroke={color} strokeWidth={strokeWidth} />
      <Circle cx={16.5} cy={16.5} r={2.5} stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function CrosshairIcon({ size = 15, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={6} stroke={color} strokeWidth={strokeWidth} />
      <Circle cx={12} cy={12} r={1.8} fill={color} />
      <Line x1={12} y1={2} x2={12} y2={6} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1={12} y1={18} x2={12} y2={22} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1={2} y1={12} x2={6} y2={12} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
      <Line x1={18} y1={12} x2={22} y2={12} stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" />
    </Svg>
  );
}

export function LifeBuoyIcon({ size = 14, color = Colors.green, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={strokeWidth} />
      <Circle cx={12} cy={12} r={4} stroke={color} strokeWidth={strokeWidth} />
      <Path d="M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5" stroke={color} strokeWidth={strokeWidth} />
    </Svg>
  );
}

export function UserBadgeIcon({ size = 40 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={8} r={4} fill="#7d8480" stroke="#18231d" strokeWidth={1.6} />
      <Path
        d="M5 20a7 7 0 0 1 14 0H5z"
        fill="#7d8480"
        stroke="#18231d"
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function BankIcon({ size = 44 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M3 10l9-6 9 6H3z" fill={Colors.tintGreen} stroke={Colors.green} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 19h18" stroke={Colors.green} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

export function LiveTrackingMap() {
  return (
    <Svg width="100%" height={205} viewBox="0 0 340 205" preserveAspectRatio="xMidYMid slice">
      <Rect width={340} height={205} fill={Colors.mapLand} />
      <Path
        d="M0 36 L112 58 L206 16 L340 42 M0 128 L94 108 L184 146 L340 112 M72 0 L94 108 L112 205 M232 0 L206 16 L202 205 M294 0 L278 205"
        stroke={Colors.mapRoadBorder}
        strokeWidth={12}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Path
        d="M0 36 L112 58 L206 16 L340 42 M0 128 L94 108 L184 146 L340 112 M72 0 L94 108 L112 205 M232 0 L206 16 L202 205 M294 0 L278 205"
        stroke="#ffffff"
        strokeWidth={8.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Path
        d="M66 150 C108 118, 134 114, 168 126 C206 138, 224 72, 266 72"
        stroke={Colors.green}
        strokeWidth={5}
        strokeLinecap="round"
        fill="none"
      />
      <G>
        <Circle cx={66} cy={150} r={11} fill="#ffffff" />
        <Circle cx={66} cy={150} r={7.5} fill={Colors.orangePin} />
      </G>
      <G transform="translate(248, 42)">
        <Path
          d="M18 0C10.8 0 5 5.8 5 13c0 9.6 13 24 13 24s13-14.4 13-24C31 5.8 25.2 0 18 0z"
          fill={Colors.greenDark}
        />
        <Circle cx={18} cy={13} r={5} fill="#ffffff" />
      </G>
    </Svg>
  );
}
