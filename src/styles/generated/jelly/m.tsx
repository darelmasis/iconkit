import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  MagicWandSparklesIconDuoRegular,
  MagicWandSparklesIconFillRegular,
  MagicWandSparklesIconRegular,
  MagnifyingGlassIconDuoRegular,
  MagnifyingGlassIconFillRegular,
  MagnifyingGlassIconRegular,
  MagnifyingGlassMinusIconDuoRegular,
  MagnifyingGlassMinusIconFillRegular,
  MagnifyingGlassMinusIconRegular,
  MagnifyingGlassPlusIconDuoRegular,
  MagnifyingGlassPlusIconFillRegular,
  MagnifyingGlassPlusIconRegular,
  MapIconDuoRegular,
  MapIconFillRegular,
  MapIconRegular,
  MicrophoneIconDuoRegular,
  MicrophoneIconFillRegular,
  MicrophoneIconRegular,
  MicrophoneSlashIconDuoRegular,
  MicrophoneSlashIconFillRegular,
  MicrophoneSlashIconRegular,
  MinusIconDuoRegular,
  MinusIconFillRegular,
  MinusIconRegular,
  MobileIconDuoRegular,
  MobileIconFillRegular,
  MobileIconRegular,
  MoneyBillIconDuoRegular,
  MoneyBillIconFillRegular,
  MoneyBillIconRegular,
  MoonIconDuoRegular,
  MoonIconFillRegular,
  MoonIconRegular,
  MugHotIconDuoRegular,
  MugHotIconFillRegular,
  MugHotIconRegular,
  MusicIconDuoRegular,
  MusicIconFillRegular,
  MusicIconRegular,
} from "../../../icons/static/jelly/m.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const MagicWandSparklesVariants = {
  "duo-regular": MagicWandSparklesIconDuoRegular,
  "fill-regular": MagicWandSparklesIconFillRegular,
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
  "fill-regular": MagnifyingGlassIconFillRegular,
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

const MagnifyingGlassMinusVariants = {
  "duo-regular": MagnifyingGlassMinusIconDuoRegular,
  "fill-regular": MagnifyingGlassMinusIconFillRegular,
  "regular": MagnifyingGlassMinusIconRegular,
};

export const MagnifyingGlassMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassMinusVariants[variant as keyof typeof MagnifyingGlassMinusVariants]
      ?? MagnifyingGlassMinusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassMinusIcon instead. */
export { MagnifyingGlassMinusIcon as MagnifyingGlassMinus };

const MagnifyingGlassPlusVariants = {
  "duo-regular": MagnifyingGlassPlusIconDuoRegular,
  "fill-regular": MagnifyingGlassPlusIconFillRegular,
  "regular": MagnifyingGlassPlusIconRegular,
};

export const MagnifyingGlassPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MagnifyingGlassPlusVariants[variant as keyof typeof MagnifyingGlassPlusVariants]
      ?? MagnifyingGlassPlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MagnifyingGlassPlusIcon instead. */
export { MagnifyingGlassPlusIcon as MagnifyingGlassPlus };

const MapVariants = {
  "duo-regular": MapIconDuoRegular,
  "fill-regular": MapIconFillRegular,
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
  "fill-regular": MicrophoneIconFillRegular,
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
  "fill-regular": MicrophoneSlashIconFillRegular,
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
  "fill-regular": MinusIconFillRegular,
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
  "fill-regular": MobileIconFillRegular,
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

const MoneyBillVariants = {
  "duo-regular": MoneyBillIconDuoRegular,
  "fill-regular": MoneyBillIconFillRegular,
  "regular": MoneyBillIconRegular,
};

export const MoneyBillIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = MoneyBillVariants[variant as keyof typeof MoneyBillVariants]
      ?? MoneyBillVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use MoneyBillIcon instead. */
export { MoneyBillIcon as MoneyBill };

const MoonVariants = {
  "duo-regular": MoonIconDuoRegular,
  "fill-regular": MoonIconFillRegular,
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
  "fill-regular": MugHotIconFillRegular,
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
  "fill-regular": MusicIconFillRegular,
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
