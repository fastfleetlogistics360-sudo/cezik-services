import {
  BadgeCheck, BriefcaseBusiness, Building, Building2, CalendarCheck, Check, ClipboardCheck,
  Clock3, Construction, HeartHandshake, Home, House, KeyRound, Luggage, PartyPopper,
  Repeat2, SearchCheck, Settings2, ShieldCheck, Sparkles,
} from "lucide-react";

const icons = {
  badge: BadgeCheck, briefcase: BriefcaseBusiness, building: Building2, buildings: Building,
  calendar: CalendarCheck, check: Check, clipboard: ClipboardCheck, clock: Clock3,
  hardhat: Construction, heart: HeartHandshake, home: Home, house: House, key: KeyRound,
  luggage: Luggage, party: PartyPopper, property: House, repeat: Repeat2, search: SearchCheck,
  settings: Settings2, shield: ShieldCheck, sparkles: Sparkles,
};

export type IconName = keyof typeof icons;

export default function Icon({ name, size = 24 }: { name: string; size?: number }) {
  const IconComponent = icons[name as IconName] ?? Sparkles;
  return <IconComponent size={size} strokeWidth={1.7} aria-hidden="true" />;
}
