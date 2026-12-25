import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MagicIconDuoRegular,
  MagicIconPressDuoRegular,
  MagicIconPressRegular,
  MagicIconRegular,
  MagicWandSparklesIconDuoRegular,
  MagicWandSparklesIconPressDuoRegular,
  MagicWandSparklesIconPressRegular,
  MagicWandSparklesIconRegular,
  MagnifyingGlassIconDuoRegular,
  MagnifyingGlassIconPressDuoRegular,
  MagnifyingGlassIconPressRegular,
  MagnifyingGlassIconRegular,
  MapIconDuoRegular,
  MapIconPressDuoRegular,
  MapIconPressRegular,
  MapIconRegular,
  MicrophoneIconDuoRegular,
  MicrophoneIconPressDuoRegular,
  MicrophoneIconPressRegular,
  MicrophoneIconRegular,
  MicrophoneSlashIconDuoRegular,
  MicrophoneSlashIconPressDuoRegular,
  MicrophoneSlashIconPressRegular,
  MicrophoneSlashIconRegular,
  MinusIconDuoRegular,
  MinusIconPressDuoRegular,
  MinusIconPressRegular,
  MinusIconRegular,
  MobileIconDuoRegular,
  MobileIconPressDuoRegular,
  MobileIconPressRegular,
  MobileIconRegular,
  MoneyBillWaveIconDuoRegular,
  MoneyBillWaveIconPressDuoRegular,
  MoneyBillWaveIconPressRegular,
  MoneyBillWaveIconRegular,
  MoonIconDuoRegular,
  MoonIconPressDuoRegular,
  MoonIconPressRegular,
  MoonIconRegular,
  MugHotIconDuoRegular,
  MugHotIconPressDuoRegular,
  MugHotIconPressRegular,
  MugHotIconRegular,
  MusicIconDuoRegular,
  MusicIconPressDuoRegular,
  MusicIconPressRegular,
  MusicIconRegular,
} from "../../../icons/static/slab/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MagicVariants = {
  "duo-regular": MagicIconDuoRegular,
  "press-duo-regular": MagicIconPressDuoRegular,
  "press-regular": MagicIconPressRegular,
  "regular": MagicIconRegular,
};

export const MagicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagicVariants[variant as keyof typeof MagicVariants]
      ?? MagicVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagicIcon instead. */
export { MagicIcon as Magic };

const MagicWandSparklesVariants = {
  "duo-regular": MagicWandSparklesIconDuoRegular,
  "press-duo-regular": MagicWandSparklesIconPressDuoRegular,
  "press-regular": MagicWandSparklesIconPressRegular,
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
  "duo-regular": MagnifyingGlassIconDuoRegular,
  "press-duo-regular": MagnifyingGlassIconPressDuoRegular,
  "press-regular": MagnifyingGlassIconPressRegular,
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
  "duo-regular": MapIconDuoRegular,
  "press-duo-regular": MapIconPressDuoRegular,
  "press-regular": MapIconPressRegular,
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
  "duo-regular": MicrophoneIconDuoRegular,
  "press-duo-regular": MicrophoneIconPressDuoRegular,
  "press-regular": MicrophoneIconPressRegular,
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
  "duo-regular": MicrophoneSlashIconDuoRegular,
  "press-duo-regular": MicrophoneSlashIconPressDuoRegular,
  "press-regular": MicrophoneSlashIconPressRegular,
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
  "duo-regular": MinusIconDuoRegular,
  "press-duo-regular": MinusIconPressDuoRegular,
  "press-regular": MinusIconPressRegular,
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
  "duo-regular": MobileIconDuoRegular,
  "press-duo-regular": MobileIconPressDuoRegular,
  "press-regular": MobileIconPressRegular,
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
  "duo-regular": MoneyBillWaveIconDuoRegular,
  "press-duo-regular": MoneyBillWaveIconPressDuoRegular,
  "press-regular": MoneyBillWaveIconPressRegular,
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
  "duo-regular": MoonIconDuoRegular,
  "press-duo-regular": MoonIconPressDuoRegular,
  "press-regular": MoonIconPressRegular,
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
  "duo-regular": MugHotIconDuoRegular,
  "press-duo-regular": MugHotIconPressDuoRegular,
  "press-regular": MugHotIconPressRegular,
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

const MusicVariants = {
  "duo-regular": MusicIconDuoRegular,
  "press-duo-regular": MusicIconPressDuoRegular,
  "press-regular": MusicIconPressRegular,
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
