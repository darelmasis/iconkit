import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MagicWandSparklesIconDuoSolid,
  MagicWandSparklesIconSolid,
  MagnifyingGlassIconDuoSolid,
  MagnifyingGlassIconSolid,
  MapIconDuoSolid,
  MapIconSolid,
  MicrophoneIconDuoSolid,
  MicrophoneIconSolid,
  MicrophoneSlashIconDuoSolid,
  MicrophoneSlashIconSolid,
  MinusIconDuoSolid,
  MinusIconSolid,
  MobileIconDuoSolid,
  MobileIconSolid,
  MoneyBillWaveIconDuoSolid,
  MoneyBillWaveIconSolid,
  MoonIconDuoSolid,
  MoonIconSolid,
  MugHotIconDuoSolid,
  MugHotIconSolid,
  MusicIconDuoSolid,
  MusicIconSolid,
} from "../../../icons/static/notdog/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MagicWandSparklesVariants = {
  "duo-solid": MagicWandSparklesIconDuoSolid,
  "solid": MagicWandSparklesIconSolid,
};

export const MagicWandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicWandSparklesVariants[variant as keyof typeof MagicWandSparklesVariants]
      ?? MagicWandSparklesVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicWandSparklesIcon instead. */
export { MagicWandSparklesIcon as MagicWandSparkles };

const MagnifyingGlassVariants = {
  "duo-solid": MagnifyingGlassIconDuoSolid,
  "solid": MagnifyingGlassIconSolid,
};

export const MagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassVariants[variant as keyof typeof MagnifyingGlassVariants]
      ?? MagnifyingGlassVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassIcon instead. */
export { MagnifyingGlassIcon as MagnifyingGlass };

const MapVariants = {
  "duo-solid": MapIconDuoSolid,
  "solid": MapIconSolid,
};

export const MapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapVariants[variant as keyof typeof MapVariants]
      ?? MapVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapIcon instead. */
export { MapIcon as Map };

const MicrophoneVariants = {
  "duo-solid": MicrophoneIconDuoSolid,
  "solid": MicrophoneIconSolid,
};

export const MicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneVariants[variant as keyof typeof MicrophoneVariants]
      ?? MicrophoneVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneIcon instead. */
export { MicrophoneIcon as Microphone };

const MicrophoneSlashVariants = {
  "duo-solid": MicrophoneSlashIconDuoSolid,
  "solid": MicrophoneSlashIconSolid,
};

export const MicrophoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneSlashVariants[variant as keyof typeof MicrophoneSlashVariants]
      ?? MicrophoneSlashVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneSlashIcon instead. */
export { MicrophoneSlashIcon as MicrophoneSlash };

const MinusVariants = {
  "duo-solid": MinusIconDuoSolid,
  "solid": MinusIconSolid,
};

export const MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MinusVariants[variant as keyof typeof MinusVariants]
      ?? MinusVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MinusIcon instead. */
export { MinusIcon as Minus };

const MobileVariants = {
  "duo-solid": MobileIconDuoSolid,
  "solid": MobileIconSolid,
};

export const MobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileVariants[variant as keyof typeof MobileVariants]
      ?? MobileVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileIcon instead. */
export { MobileIcon as Mobile };

const MoneyBillWaveVariants = {
  "duo-solid": MoneyBillWaveIconDuoSolid,
  "solid": MoneyBillWaveIconSolid,
};

export const MoneyBillWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillWaveVariants[variant as keyof typeof MoneyBillWaveVariants]
      ?? MoneyBillWaveVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillWaveIcon instead. */
export { MoneyBillWaveIcon as MoneyBillWave };

const MoonVariants = {
  "duo-solid": MoonIconDuoSolid,
  "solid": MoonIconSolid,
};

export const MoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonVariants[variant as keyof typeof MoonVariants]
      ?? MoonVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonIcon instead. */
export { MoonIcon as Moon };

const MugHotVariants = {
  "duo-solid": MugHotIconDuoSolid,
  "solid": MugHotIconSolid,
};

export const MugHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugHotVariants[variant as keyof typeof MugHotVariants]
      ?? MugHotVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugHotIcon instead. */
export { MugHotIcon as MugHot };

const MusicVariants = {
  "duo-solid": MusicIconDuoSolid,
  "solid": MusicIconSolid,
};

export const MusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicVariants[variant as keyof typeof MusicVariants]
      ?? MusicVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicIcon instead. */
export { MusicIcon as Music };
