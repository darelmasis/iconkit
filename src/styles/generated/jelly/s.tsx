import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ShareAltIconDuoRegular,
  ShareAltIconFillRegular,
  ShareAltIconRegular,
  ShieldIconDuoRegular,
  ShieldIconFillRegular,
  ShieldIconRegular,
  ShieldAltIconDuoRegular,
  ShieldAltIconFillRegular,
  ShieldAltIconRegular,
  ShipIconDuoRegular,
  ShipIconFillRegular,
  ShipIconRegular,
  ShirtIconDuoRegular,
  ShirtIconFillRegular,
  ShirtIconRegular,
  ShopIconDuoRegular,
  ShopIconFillRegular,
  ShopIconRegular,
  SidebarIconDuoRegular,
  SidebarIconFillRegular,
  SidebarIconRegular,
  SidebarFlipIconDuoRegular,
  SidebarFlipIconFillRegular,
  SidebarFlipIconRegular,
  SignalAltIconDuoRegular,
  SignalAltIconFillRegular,
  SignalAltIconRegular,
  SignalAlt1IconDuoRegular,
  SignalAlt1IconFillRegular,
  SignalAlt1IconRegular,
  SignalAlt2IconDuoRegular,
  SignalAlt2IconFillRegular,
  SignalAlt2IconRegular,
  SignalAlt3IconDuoRegular,
  SignalAlt3IconFillRegular,
  SignalAlt3IconRegular,
  SignalAltSlashIconDuoRegular,
  SignalAltSlashIconFillRegular,
  SignalAltSlashIconRegular,
  SkullIconDuoRegular,
  SkullIconFillRegular,
  SkullIconRegular,
  SlidersIconDuoRegular,
  SlidersIconFillRegular,
  SlidersIconRegular,
  SnowflakeIconDuoRegular,
  SnowflakeIconFillRegular,
  SnowflakeIconRegular,
  SortIconDuoRegular,
  SortIconFillRegular,
  SortIconRegular,
  SparklesIconDuoRegular,
  SparklesIconFillRegular,
  SparklesIconRegular,
  SquareIconDuoRegular,
  SquareIconFillRegular,
  SquareIconRegular,
  SquareCodeIconDuoRegular,
  SquareCodeIconFillRegular,
  SquareCodeIconRegular,
  StarIconDuoRegular,
  StarIconFillRegular,
  StarIconRegular,
  StarHalfIconDuoRegular,
  StarHalfIconFillRegular,
  StarHalfIconRegular,
  StopIconDuoRegular,
  StopIconFillRegular,
  StopIconRegular,
  StopwatchIconDuoRegular,
  StopwatchIconFillRegular,
  StopwatchIconRegular,
  StrikethroughIconDuoRegular,
  StrikethroughIconFillRegular,
  StrikethroughIconRegular,
  SuitcaseIconDuoRegular,
  SuitcaseIconFillRegular,
  SuitcaseIconRegular,
  SunIconDuoRegular,
  SunIconFillRegular,
  SunIconRegular,
} from "../../../icons/static/jelly/s.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ShareAltVariants = {
  "duo-regular": ShareAltIconDuoRegular,
  "fill-regular": ShareAltIconFillRegular,
  "regular": ShareAltIconRegular,
};

export const ShareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShareAltVariants[variant as keyof typeof ShareAltVariants]
      ?? ShareAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShareAltIcon instead. */
export { ShareAltIcon as ShareAlt };

const ShieldVariants = {
  "duo-regular": ShieldIconDuoRegular,
  "fill-regular": ShieldIconFillRegular,
  "regular": ShieldIconRegular,
};

export const ShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldVariants[variant as keyof typeof ShieldVariants]
      ?? ShieldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldIcon instead. */
export { ShieldIcon as Shield };

const ShieldAltVariants = {
  "duo-regular": ShieldAltIconDuoRegular,
  "fill-regular": ShieldAltIconFillRegular,
  "regular": ShieldAltIconRegular,
};

export const ShieldAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldAltVariants[variant as keyof typeof ShieldAltVariants]
      ?? ShieldAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldAltIcon instead. */
export { ShieldAltIcon as ShieldAlt };

const ShipVariants = {
  "duo-regular": ShipIconDuoRegular,
  "fill-regular": ShipIconFillRegular,
  "regular": ShipIconRegular,
};

export const ShipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShipVariants[variant as keyof typeof ShipVariants]
      ?? ShipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShipIcon instead. */
export { ShipIcon as Ship };

const ShirtVariants = {
  "duo-regular": ShirtIconDuoRegular,
  "fill-regular": ShirtIconFillRegular,
  "regular": ShirtIconRegular,
};

export const ShirtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtVariants[variant as keyof typeof ShirtVariants]
      ?? ShirtVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtIcon instead. */
export { ShirtIcon as Shirt };

const ShopVariants = {
  "duo-regular": ShopIconDuoRegular,
  "fill-regular": ShopIconFillRegular,
  "regular": ShopIconRegular,
};

export const ShopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShopVariants[variant as keyof typeof ShopVariants]
      ?? ShopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShopIcon instead. */
export { ShopIcon as Shop };

const SidebarVariants = {
  "duo-regular": SidebarIconDuoRegular,
  "fill-regular": SidebarIconFillRegular,
  "regular": SidebarIconRegular,
};

export const SidebarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SidebarVariants[variant as keyof typeof SidebarVariants]
      ?? SidebarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SidebarIcon instead. */
export { SidebarIcon as Sidebar };

const SidebarFlipVariants = {
  "duo-regular": SidebarFlipIconDuoRegular,
  "fill-regular": SidebarFlipIconFillRegular,
  "regular": SidebarFlipIconRegular,
};

export const SidebarFlipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SidebarFlipVariants[variant as keyof typeof SidebarFlipVariants]
      ?? SidebarFlipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SidebarFlipIcon instead. */
export { SidebarFlipIcon as SidebarFlip };

const SignalAltVariants = {
  "duo-regular": SignalAltIconDuoRegular,
  "fill-regular": SignalAltIconFillRegular,
  "regular": SignalAltIconRegular,
};

export const SignalAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAltVariants[variant as keyof typeof SignalAltVariants]
      ?? SignalAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAltIcon instead. */
export { SignalAltIcon as SignalAlt };

const SignalAlt1Variants = {
  "duo-regular": SignalAlt1IconDuoRegular,
  "fill-regular": SignalAlt1IconFillRegular,
  "regular": SignalAlt1IconRegular,
};

export const SignalAlt1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt1Variants[variant as keyof typeof SignalAlt1Variants]
      ?? SignalAlt1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt1Icon instead. */
export { SignalAlt1Icon as SignalAlt1 };

const SignalAlt2Variants = {
  "duo-regular": SignalAlt2IconDuoRegular,
  "fill-regular": SignalAlt2IconFillRegular,
  "regular": SignalAlt2IconRegular,
};

export const SignalAlt2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt2Variants[variant as keyof typeof SignalAlt2Variants]
      ?? SignalAlt2Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt2Icon instead. */
export { SignalAlt2Icon as SignalAlt2 };

const SignalAlt3Variants = {
  "duo-regular": SignalAlt3IconDuoRegular,
  "fill-regular": SignalAlt3IconFillRegular,
  "regular": SignalAlt3IconRegular,
};

export const SignalAlt3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt3Variants[variant as keyof typeof SignalAlt3Variants]
      ?? SignalAlt3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt3Icon instead. */
export { SignalAlt3Icon as SignalAlt3 };

const SignalAltSlashVariants = {
  "duo-regular": SignalAltSlashIconDuoRegular,
  "fill-regular": SignalAltSlashIconFillRegular,
  "regular": SignalAltSlashIconRegular,
};

export const SignalAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAltSlashVariants[variant as keyof typeof SignalAltSlashVariants]
      ?? SignalAltSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAltSlashIcon instead. */
export { SignalAltSlashIcon as SignalAltSlash };

const SkullVariants = {
  "duo-regular": SkullIconDuoRegular,
  "fill-regular": SkullIconFillRegular,
  "regular": SkullIconRegular,
};

export const SkullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullVariants[variant as keyof typeof SkullVariants]
      ?? SkullVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullIcon instead. */
export { SkullIcon as Skull };

const SlidersVariants = {
  "duo-regular": SlidersIconDuoRegular,
  "fill-regular": SlidersIconFillRegular,
  "regular": SlidersIconRegular,
};

export const SlidersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersVariants[variant as keyof typeof SlidersVariants]
      ?? SlidersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersIcon instead. */
export { SlidersIcon as Sliders };

const SnowflakeVariants = {
  "duo-regular": SnowflakeIconDuoRegular,
  "fill-regular": SnowflakeIconFillRegular,
  "regular": SnowflakeIconRegular,
};

export const SnowflakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowflakeVariants[variant as keyof typeof SnowflakeVariants]
      ?? SnowflakeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowflakeIcon instead. */
export { SnowflakeIcon as Snowflake };

const SortVariants = {
  "duo-regular": SortIconDuoRegular,
  "fill-regular": SortIconFillRegular,
  "regular": SortIconRegular,
};

export const SortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SortVariants[variant as keyof typeof SortVariants]
      ?? SortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SortIcon instead. */
export { SortIcon as Sort };

const SparklesVariants = {
  "duo-regular": SparklesIconDuoRegular,
  "fill-regular": SparklesIconFillRegular,
  "regular": SparklesIconRegular,
};

export const SparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SparklesVariants[variant as keyof typeof SparklesVariants]
      ?? SparklesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SparklesIcon instead. */
export { SparklesIcon as Sparkles };

const SquareVariants = {
  "duo-regular": SquareIconDuoRegular,
  "fill-regular": SquareIconFillRegular,
  "regular": SquareIconRegular,
};

export const SquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareVariants[variant as keyof typeof SquareVariants]
      ?? SquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareIcon instead. */
export { SquareIcon as Square };

const SquareCodeVariants = {
  "duo-regular": SquareCodeIconDuoRegular,
  "fill-regular": SquareCodeIconFillRegular,
  "regular": SquareCodeIconRegular,
};

export const SquareCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareCodeVariants[variant as keyof typeof SquareCodeVariants]
      ?? SquareCodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareCodeIcon instead. */
export { SquareCodeIcon as SquareCode };

const StarVariants = {
  "duo-regular": StarIconDuoRegular,
  "fill-regular": StarIconFillRegular,
  "regular": StarIconRegular,
};

export const StarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarVariants[variant as keyof typeof StarVariants]
      ?? StarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarIcon instead. */
export { StarIcon as Star };

const StarHalfVariants = {
  "duo-regular": StarHalfIconDuoRegular,
  "fill-regular": StarHalfIconFillRegular,
  "regular": StarHalfIconRegular,
};

export const StarHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarHalfVariants[variant as keyof typeof StarHalfVariants]
      ?? StarHalfVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarHalfIcon instead. */
export { StarHalfIcon as StarHalf };

const StopVariants = {
  "duo-regular": StopIconDuoRegular,
  "fill-regular": StopIconFillRegular,
  "regular": StopIconRegular,
};

export const StopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopVariants[variant as keyof typeof StopVariants]
      ?? StopVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopIcon instead. */
export { StopIcon as Stop };

const StopwatchVariants = {
  "duo-regular": StopwatchIconDuoRegular,
  "fill-regular": StopwatchIconFillRegular,
  "regular": StopwatchIconRegular,
};

export const StopwatchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopwatchVariants[variant as keyof typeof StopwatchVariants]
      ?? StopwatchVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopwatchIcon instead. */
export { StopwatchIcon as Stopwatch };

const StrikethroughVariants = {
  "duo-regular": StrikethroughIconDuoRegular,
  "fill-regular": StrikethroughIconFillRegular,
  "regular": StrikethroughIconRegular,
};

export const StrikethroughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StrikethroughVariants[variant as keyof typeof StrikethroughVariants]
      ?? StrikethroughVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StrikethroughIcon instead. */
export { StrikethroughIcon as Strikethrough };

const SuitcaseVariants = {
  "duo-regular": SuitcaseIconDuoRegular,
  "fill-regular": SuitcaseIconFillRegular,
  "regular": SuitcaseIconRegular,
};

export const SuitcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SuitcaseVariants[variant as keyof typeof SuitcaseVariants]
      ?? SuitcaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SuitcaseIcon instead. */
export { SuitcaseIcon as Suitcase };

const SunVariants = {
  "duo-regular": SunIconDuoRegular,
  "fill-regular": SunIconFillRegular,
  "regular": SunIconRegular,
};

export const SunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunVariants[variant as keyof typeof SunVariants]
      ?? SunVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunIcon instead. */
export { SunIcon as Sun };
