import {
  Bike,
  CableCar,
  Camera,
  Car,
  Coffee,
  Compass,
  Fish,
  Flame,
  Footprints,
  Gauge,
  Home,
  Hotel,
  Landmark,
  Mountain,
  MountainSnow,
  Snowflake,
  Sparkles,
  Tent,
  Trees,
  Utensils,
  Waves,
  Wind,
  Wrench,
  type LucideProps,
} from "lucide-react";

const iconMap = {
  MountainSnow,
  Mountain,
  Snowflake,
  Compass,
  Wrench,
  Gauge,
  Tent,
  Wind,
  Sparkles,
  Footprints,
  Flame,
  CableCar,
  Trees,
  Bike,
  Fish,
  Landmark,
  Coffee,
  Utensils,
  Camera,
  Hotel,
  Car,
  Home,
  Waves,
};

export type IconName = keyof typeof iconMap;

export function DynamicIcon({
  name,
  ...props
}: { name: IconName } & LucideProps) {
  const Icon = iconMap[name] ?? MountainSnow;
  return <Icon {...props} />;
}
