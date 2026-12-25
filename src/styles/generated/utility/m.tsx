import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MagicIconDuoSemibold,
  MagicIconFillSemibold,
  MagicIconSemibold,
  MagicWandSparklesIconDuoSemibold,
  MagicWandSparklesIconFillSemibold,
  MagicWandSparklesIconSemibold,
  MagnifyingGlassIconDuoSemibold,
  MagnifyingGlassIconFillSemibold,
  MagnifyingGlassIconSemibold,
  MagnifyingGlassMinusIconDuoSemibold,
  MagnifyingGlassMinusIconFillSemibold,
  MagnifyingGlassMinusIconSemibold,
  MagnifyingGlassPlusIconDuoSemibold,
  MagnifyingGlassPlusIconFillSemibold,
  MagnifyingGlassPlusIconSemibold,
  MapIconDuoSemibold,
  MapIconFillSemibold,
  MapIconSemibold,
  MicrochipIconDuoSemibold,
  MicrochipIconFillSemibold,
  MicrochipIconSemibold,
  MicrophoneIconDuoSemibold,
  MicrophoneIconFillSemibold,
  MicrophoneIconSemibold,
  MicrophoneSlashIconDuoSemibold,
  MicrophoneSlashIconFillSemibold,
  MicrophoneSlashIconSemibold,
  MinusIconDuoSemibold,
  MinusIconFillSemibold,
  MinusIconSemibold,
  MobileIconDuoSemibold,
  MobileIconFillSemibold,
  MobileIconSemibold,
  MoneyBillIconDuoSemibold,
  MoneyBillIconFillSemibold,
  MoneyBillIconSemibold,
  MoneyBillWaveIconDuoSemibold,
  MoneyBillWaveIconFillSemibold,
  MoneyBillWaveIconSemibold,
  MoonIconDuoSemibold,
  MoonIconFillSemibold,
  MoonIconSemibold,
  MoonStarIconDuoSemibold,
  MoonStarIconFillSemibold,
  MoonStarIconSemibold,
  MugHotIconDuoSemibold,
  MugHotIconFillSemibold,
  MugHotIconSemibold,
  MusicIconDuoSemibold,
  MusicIconFillSemibold,
  MusicIconSemibold,
} from "../../../icons/static/utility/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MagicVariants = {
  "duo-semibold": MagicIconDuoSemibold,
  "fill-semibold": MagicIconFillSemibold,
  "semibold": MagicIconSemibold,
};

export const MagicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicVariants[variant as keyof typeof MagicVariants]
      ?? MagicVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicIcon instead. */
export { MagicIcon as Magic };

const MagicWandSparklesVariants = {
  "duo-semibold": MagicWandSparklesIconDuoSemibold,
  "fill-semibold": MagicWandSparklesIconFillSemibold,
  "semibold": MagicWandSparklesIconSemibold,
};

export const MagicWandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicWandSparklesVariants[variant as keyof typeof MagicWandSparklesVariants]
      ?? MagicWandSparklesVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicWandSparklesIcon instead. */
export { MagicWandSparklesIcon as MagicWandSparkles };

const MagnifyingGlassVariants = {
  "duo-semibold": MagnifyingGlassIconDuoSemibold,
  "fill-semibold": MagnifyingGlassIconFillSemibold,
  "semibold": MagnifyingGlassIconSemibold,
};

export const MagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassVariants[variant as keyof typeof MagnifyingGlassVariants]
      ?? MagnifyingGlassVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassIcon instead. */
export { MagnifyingGlassIcon as MagnifyingGlass };

const MagnifyingGlassMinusVariants = {
  "duo-semibold": MagnifyingGlassMinusIconDuoSemibold,
  "fill-semibold": MagnifyingGlassMinusIconFillSemibold,
  "semibold": MagnifyingGlassMinusIconSemibold,
};

export const MagnifyingGlassMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassMinusVariants[variant as keyof typeof MagnifyingGlassMinusVariants]
      ?? MagnifyingGlassMinusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassMinusIcon instead. */
export { MagnifyingGlassMinusIcon as MagnifyingGlassMinus };

const MagnifyingGlassPlusVariants = {
  "duo-semibold": MagnifyingGlassPlusIconDuoSemibold,
  "fill-semibold": MagnifyingGlassPlusIconFillSemibold,
  "semibold": MagnifyingGlassPlusIconSemibold,
};

export const MagnifyingGlassPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassPlusVariants[variant as keyof typeof MagnifyingGlassPlusVariants]
      ?? MagnifyingGlassPlusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassPlusIcon instead. */
export { MagnifyingGlassPlusIcon as MagnifyingGlassPlus };

const MapVariants = {
  "duo-semibold": MapIconDuoSemibold,
  "fill-semibold": MapIconFillSemibold,
  "semibold": MapIconSemibold,
};

export const MapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapVariants[variant as keyof typeof MapVariants]
      ?? MapVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapIcon instead. */
export { MapIcon as Map };

const MicrochipVariants = {
  "duo-semibold": MicrochipIconDuoSemibold,
  "fill-semibold": MicrochipIconFillSemibold,
  "semibold": MicrochipIconSemibold,
};

export const MicrochipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrochipVariants[variant as keyof typeof MicrochipVariants]
      ?? MicrochipVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrochipIcon instead. */
export { MicrochipIcon as Microchip };

const MicrophoneVariants = {
  "duo-semibold": MicrophoneIconDuoSemibold,
  "fill-semibold": MicrophoneIconFillSemibold,
  "semibold": MicrophoneIconSemibold,
};

export const MicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneVariants[variant as keyof typeof MicrophoneVariants]
      ?? MicrophoneVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneIcon instead. */
export { MicrophoneIcon as Microphone };

const MicrophoneSlashVariants = {
  "duo-semibold": MicrophoneSlashIconDuoSemibold,
  "fill-semibold": MicrophoneSlashIconFillSemibold,
  "semibold": MicrophoneSlashIconSemibold,
};

export const MicrophoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneSlashVariants[variant as keyof typeof MicrophoneSlashVariants]
      ?? MicrophoneSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneSlashIcon instead. */
export { MicrophoneSlashIcon as MicrophoneSlash };

const MinusVariants = {
  "duo-semibold": MinusIconDuoSemibold,
  "fill-semibold": MinusIconFillSemibold,
  "semibold": MinusIconSemibold,
};

export const MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MinusVariants[variant as keyof typeof MinusVariants]
      ?? MinusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MinusIcon instead. */
export { MinusIcon as Minus };

const MobileVariants = {
  "duo-semibold": MobileIconDuoSemibold,
  "fill-semibold": MobileIconFillSemibold,
  "semibold": MobileIconSemibold,
};

export const MobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileVariants[variant as keyof typeof MobileVariants]
      ?? MobileVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileIcon instead. */
export { MobileIcon as Mobile };

const MoneyBillVariants = {
  "duo-semibold": MoneyBillIconDuoSemibold,
  "fill-semibold": MoneyBillIconFillSemibold,
  "semibold": MoneyBillIconSemibold,
};

export const MoneyBillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillVariants[variant as keyof typeof MoneyBillVariants]
      ?? MoneyBillVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillIcon instead. */
export { MoneyBillIcon as MoneyBill };

const MoneyBillWaveVariants = {
  "duo-semibold": MoneyBillWaveIconDuoSemibold,
  "fill-semibold": MoneyBillWaveIconFillSemibold,
  "semibold": MoneyBillWaveIconSemibold,
};

export const MoneyBillWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillWaveVariants[variant as keyof typeof MoneyBillWaveVariants]
      ?? MoneyBillWaveVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillWaveIcon instead. */
export { MoneyBillWaveIcon as MoneyBillWave };

const MoonVariants = {
  "duo-semibold": MoonIconDuoSemibold,
  "fill-semibold": MoonIconFillSemibold,
  "semibold": MoonIconSemibold,
};

export const MoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonVariants[variant as keyof typeof MoonVariants]
      ?? MoonVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonIcon instead. */
export { MoonIcon as Moon };

const MoonStarVariants = {
  "duo-semibold": MoonStarIconDuoSemibold,
  "fill-semibold": MoonStarIconFillSemibold,
  "semibold": MoonStarIconSemibold,
};

export const MoonStarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonStarVariants[variant as keyof typeof MoonStarVariants]
      ?? MoonStarVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonStarIcon instead. */
export { MoonStarIcon as MoonStar };

const MugHotVariants = {
  "duo-semibold": MugHotIconDuoSemibold,
  "fill-semibold": MugHotIconFillSemibold,
  "semibold": MugHotIconSemibold,
};

export const MugHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugHotVariants[variant as keyof typeof MugHotVariants]
      ?? MugHotVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugHotIcon instead. */
export { MugHotIcon as MugHot };

const MusicVariants = {
  "duo-semibold": MusicIconDuoSemibold,
  "fill-semibold": MusicIconFillSemibold,
  "semibold": MusicIconSemibold,
};

export const MusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicVariants[variant as keyof typeof MusicVariants]
      ?? MusicVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicIcon instead. */
export { MusicIcon as Music };
