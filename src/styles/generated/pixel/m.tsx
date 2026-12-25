import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MagicWandSparklesIconRegular,
  MagnifyingGlassIconRegular,
  MapIconRegular,
  MicrophoneIconRegular,
  MicrophoneSlashIconRegular,
  MinusIconRegular,
  MobileIconRegular,
  MoneyBillWaveIconRegular,
  MoonIconRegular,
  MugHotIconRegular,
  MushroomIconRegular,
  MusicIconRegular,
} from "../../../icons/static/pixel/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MagicWandSparklesVariants = {
  "regular": MagicWandSparklesIconRegular,
};

export const MagicWandSparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicWandSparklesVariants[variant as keyof typeof MagicWandSparklesVariants]
      ?? MagicWandSparklesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicWandSparklesIcon instead. */
export { MagicWandSparklesIcon as MagicWandSparkles };

const MagnifyingGlassVariants = {
  "regular": MagnifyingGlassIconRegular,
};

export const MagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassVariants[variant as keyof typeof MagnifyingGlassVariants]
      ?? MagnifyingGlassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassIcon instead. */
export { MagnifyingGlassIcon as MagnifyingGlass };

const MapVariants = {
  "regular": MapIconRegular,
};

export const MapIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MapVariants[variant as keyof typeof MapVariants]
      ?? MapVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MapIcon instead. */
export { MapIcon as Map };

const MicrophoneVariants = {
  "regular": MicrophoneIconRegular,
};

export const MicrophoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneVariants[variant as keyof typeof MicrophoneVariants]
      ?? MicrophoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneIcon instead. */
export { MicrophoneIcon as Microphone };

const MicrophoneSlashVariants = {
  "regular": MicrophoneSlashIconRegular,
};

export const MicrophoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MicrophoneSlashVariants[variant as keyof typeof MicrophoneSlashVariants]
      ?? MicrophoneSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MicrophoneSlashIcon instead. */
export { MicrophoneSlashIcon as MicrophoneSlash };

const MinusVariants = {
  "regular": MinusIconRegular,
};

export const MinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MinusVariants[variant as keyof typeof MinusVariants]
      ?? MinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MinusIcon instead. */
export { MinusIcon as Minus };

const MobileVariants = {
  "regular": MobileIconRegular,
};

export const MobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MobileVariants[variant as keyof typeof MobileVariants]
      ?? MobileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MobileIcon instead. */
export { MobileIcon as Mobile };

const MoneyBillWaveVariants = {
  "regular": MoneyBillWaveIconRegular,
};

export const MoneyBillWaveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillWaveVariants[variant as keyof typeof MoneyBillWaveVariants]
      ?? MoneyBillWaveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillWaveIcon instead. */
export { MoneyBillWaveIcon as MoneyBillWave };

const MoonVariants = {
  "regular": MoonIconRegular,
};

export const MoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoonVariants[variant as keyof typeof MoonVariants]
      ?? MoonVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoonIcon instead. */
export { MoonIcon as Moon };

const MugHotVariants = {
  "regular": MugHotIconRegular,
};

export const MugHotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MugHotVariants[variant as keyof typeof MugHotVariants]
      ?? MugHotVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MugHotIcon instead. */
export { MugHotIcon as MugHot };

const MushroomVariants = {
  "regular": MushroomIconRegular,
};

export const MushroomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MushroomVariants[variant as keyof typeof MushroomVariants]
      ?? MushroomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MushroomIcon instead. */
export { MushroomIcon as Mushroom };

const MusicVariants = {
  "regular": MusicIconRegular,
};

export const MusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MusicVariants[variant as keyof typeof MusicVariants]
      ?? MusicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MusicIcon instead. */
export { MusicIcon as Music };
