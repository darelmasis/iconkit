import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MagicIconSemibold,
  MagicWandSparklesIconSemibold,
  MagnifyingGlassIconSemibold,
  MagnifyingGlassMinusIconSemibold,
  MagnifyingGlassPlusIconSemibold,
  MapIconSemibold,
  MicrochipIconSemibold,
  MicrophoneIconSemibold,
  MicrophoneSlashIconSemibold,
  MinusIconSemibold,
  MobileIconSemibold,
  MoneyBillIconSemibold,
  MoneyBillWaveIconSemibold,
  MoonIconSemibold,
  MoonStarIconSemibold,
  MugHotIconSemibold,
  MusicIconSemibold,
} from "../../../icons/static/whiteboard/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MagicVariants = {
  "semibold": MagicIconSemibold,
};

export const MagicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicVariants[variant as keyof typeof MagicVariants]
      ?? MagicVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicIcon instead. */
export { MagicIcon as Magic };

const MagicWandSparklesVariants = {
  "semibold": MagicWandSparklesIconSemibold,
};

export const MagicWandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicWandSparklesVariants[variant as keyof typeof MagicWandSparklesVariants]
      ?? MagicWandSparklesVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicWandSparklesIcon instead. */
export { MagicWandSparklesIcon as MagicWandSparkles };

const MagnifyingGlassVariants = {
  "semibold": MagnifyingGlassIconSemibold,
};

export const MagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassVariants[variant as keyof typeof MagnifyingGlassVariants]
      ?? MagnifyingGlassVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassIcon instead. */
export { MagnifyingGlassIcon as MagnifyingGlass };

const MagnifyingGlassMinusVariants = {
  "semibold": MagnifyingGlassMinusIconSemibold,
};

export const MagnifyingGlassMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassMinusVariants[variant as keyof typeof MagnifyingGlassMinusVariants]
      ?? MagnifyingGlassMinusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassMinusIcon instead. */
export { MagnifyingGlassMinusIcon as MagnifyingGlassMinus };

const MagnifyingGlassPlusVariants = {
  "semibold": MagnifyingGlassPlusIconSemibold,
};

export const MagnifyingGlassPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassPlusVariants[variant as keyof typeof MagnifyingGlassPlusVariants]
      ?? MagnifyingGlassPlusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassPlusIcon instead. */
export { MagnifyingGlassPlusIcon as MagnifyingGlassPlus };

const MapVariants = {
  "semibold": MapIconSemibold,
};

export const MapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapVariants[variant as keyof typeof MapVariants]
      ?? MapVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapIcon instead. */
export { MapIcon as Map };

const MicrochipVariants = {
  "semibold": MicrochipIconSemibold,
};

export const MicrochipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrochipVariants[variant as keyof typeof MicrochipVariants]
      ?? MicrochipVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrochipIcon instead. */
export { MicrochipIcon as Microchip };

const MicrophoneVariants = {
  "semibold": MicrophoneIconSemibold,
};

export const MicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneVariants[variant as keyof typeof MicrophoneVariants]
      ?? MicrophoneVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneIcon instead. */
export { MicrophoneIcon as Microphone };

const MicrophoneSlashVariants = {
  "semibold": MicrophoneSlashIconSemibold,
};

export const MicrophoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneSlashVariants[variant as keyof typeof MicrophoneSlashVariants]
      ?? MicrophoneSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneSlashIcon instead. */
export { MicrophoneSlashIcon as MicrophoneSlash };

const MinusVariants = {
  "semibold": MinusIconSemibold,
};

export const MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MinusVariants[variant as keyof typeof MinusVariants]
      ?? MinusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MinusIcon instead. */
export { MinusIcon as Minus };

const MobileVariants = {
  "semibold": MobileIconSemibold,
};

export const MobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileVariants[variant as keyof typeof MobileVariants]
      ?? MobileVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileIcon instead. */
export { MobileIcon as Mobile };

const MoneyBillVariants = {
  "semibold": MoneyBillIconSemibold,
};

export const MoneyBillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillVariants[variant as keyof typeof MoneyBillVariants]
      ?? MoneyBillVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillIcon instead. */
export { MoneyBillIcon as MoneyBill };

const MoneyBillWaveVariants = {
  "semibold": MoneyBillWaveIconSemibold,
};

export const MoneyBillWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillWaveVariants[variant as keyof typeof MoneyBillWaveVariants]
      ?? MoneyBillWaveVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillWaveIcon instead. */
export { MoneyBillWaveIcon as MoneyBillWave };

const MoonVariants = {
  "semibold": MoonIconSemibold,
};

export const MoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonVariants[variant as keyof typeof MoonVariants]
      ?? MoonVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonIcon instead. */
export { MoonIcon as Moon };

const MoonStarVariants = {
  "semibold": MoonStarIconSemibold,
};

export const MoonStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonStarVariants[variant as keyof typeof MoonStarVariants]
      ?? MoonStarVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonStarIcon instead. */
export { MoonStarIcon as MoonStar };

const MugHotVariants = {
  "semibold": MugHotIconSemibold,
};

export const MugHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugHotVariants[variant as keyof typeof MugHotVariants]
      ?? MugHotVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugHotIcon instead. */
export { MugHotIcon as MugHot };

const MusicVariants = {
  "semibold": MusicIconSemibold,
};

export const MusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicVariants[variant as keyof typeof MusicVariants]
      ?? MusicVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicIcon instead. */
export { MusicIcon as Music };
