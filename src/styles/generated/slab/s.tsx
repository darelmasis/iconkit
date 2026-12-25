import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ShareAltIconDuoRegular,
  ShareAltIconPressDuoRegular,
  ShareAltIconPressRegular,
  ShareAltIconRegular,
  ShieldIconDuoRegular,
  ShieldIconPressDuoRegular,
  ShieldIconPressRegular,
  ShieldIconRegular,
  ShipIconDuoRegular,
  ShipIconPressDuoRegular,
  ShipIconPressRegular,
  ShipIconRegular,
  ShirtIconDuoRegular,
  ShirtIconPressDuoRegular,
  ShirtIconPressRegular,
  ShirtIconRegular,
  ShopIconDuoRegular,
  ShopIconPressDuoRegular,
  ShopIconPressRegular,
  ShopIconRegular,
  SignalIconDuoRegular,
  SignalIconPressDuoRegular,
  SignalIconPressRegular,
  SignalIconRegular,
  SignalAltIconDuoRegular,
  SignalAltIconPressDuoRegular,
  SignalAltIconPressRegular,
  SignalAltIconRegular,
  SignalAlt1IconDuoRegular,
  SignalAlt1IconPressDuoRegular,
  SignalAlt1IconPressRegular,
  SignalAlt1IconRegular,
  SignalAlt2IconDuoRegular,
  SignalAlt2IconPressDuoRegular,
  SignalAlt2IconPressRegular,
  SignalAlt2IconRegular,
  SignalAlt3IconDuoRegular,
  SignalAlt3IconPressDuoRegular,
  SignalAlt3IconPressRegular,
  SignalAlt3IconRegular,
  SignalAltSlashIconDuoRegular,
  SignalAltSlashIconPressDuoRegular,
  SignalAltSlashIconPressRegular,
  SignalAltSlashIconRegular,
  SkullIconDuoRegular,
  SkullIconPressDuoRegular,
  SkullIconPressRegular,
  SkullIconRegular,
  SkullCrossbonesIconDuoRegular,
  SkullCrossbonesIconPressDuoRegular,
  SkullCrossbonesIconPressRegular,
  SkullCrossbonesIconRegular,
  SlidersIconDuoRegular,
  SlidersIconPressDuoRegular,
  SlidersIconPressRegular,
  SlidersIconRegular,
  SnowflakeIconDuoRegular,
  SnowflakeIconPressDuoRegular,
  SnowflakeIconPressRegular,
  SnowflakeIconRegular,
  SortIconDuoRegular,
  SortIconPressDuoRegular,
  SortIconPressRegular,
  SortIconRegular,
  SquareIconDuoRegular,
  SquareIconPressDuoRegular,
  SquareIconPressRegular,
  SquareIconRegular,
  StarIconDuoRegular,
  StarIconPressDuoRegular,
  StarIconPressRegular,
  StarIconRegular,
  StarHalfIconDuoRegular,
  StarHalfIconPressDuoRegular,
  StarHalfIconPressRegular,
  StarHalfIconRegular,
  StopIconDuoRegular,
  StopIconPressDuoRegular,
  StopIconPressRegular,
  StopIconRegular,
  StopwatchIconDuoRegular,
  StopwatchIconPressDuoRegular,
  StopwatchIconPressRegular,
  StopwatchIconRegular,
  SuitcaseIconDuoRegular,
  SuitcaseIconPressDuoRegular,
  SuitcaseIconPressRegular,
  SuitcaseIconRegular,
  SunIconDuoRegular,
  SunIconPressDuoRegular,
  SunIconPressRegular,
  SunIconRegular,
} from "../../../icons/static/slab/s.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ShareAltVariants = {
  "duo-regular": ShareAltIconDuoRegular,
  "press-duo-regular": ShareAltIconPressDuoRegular,
  "press-regular": ShareAltIconPressRegular,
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
  "press-duo-regular": ShieldIconPressDuoRegular,
  "press-regular": ShieldIconPressRegular,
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

const ShipVariants = {
  "duo-regular": ShipIconDuoRegular,
  "press-duo-regular": ShipIconPressDuoRegular,
  "press-regular": ShipIconPressRegular,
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
  "press-duo-regular": ShirtIconPressDuoRegular,
  "press-regular": ShirtIconPressRegular,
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
  "press-duo-regular": ShopIconPressDuoRegular,
  "press-regular": ShopIconPressRegular,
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

const SignalVariants = {
  "duo-regular": SignalIconDuoRegular,
  "press-duo-regular": SignalIconPressDuoRegular,
  "press-regular": SignalIconPressRegular,
  "regular": SignalIconRegular,
};

export const SignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalVariants[variant as keyof typeof SignalVariants]
      ?? SignalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalIcon instead. */
export { SignalIcon as Signal };

const SignalAltVariants = {
  "duo-regular": SignalAltIconDuoRegular,
  "press-duo-regular": SignalAltIconPressDuoRegular,
  "press-regular": SignalAltIconPressRegular,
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
  "press-duo-regular": SignalAlt1IconPressDuoRegular,
  "press-regular": SignalAlt1IconPressRegular,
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
  "press-duo-regular": SignalAlt2IconPressDuoRegular,
  "press-regular": SignalAlt2IconPressRegular,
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
  "press-duo-regular": SignalAlt3IconPressDuoRegular,
  "press-regular": SignalAlt3IconPressRegular,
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
  "press-duo-regular": SignalAltSlashIconPressDuoRegular,
  "press-regular": SignalAltSlashIconPressRegular,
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
  "press-duo-regular": SkullIconPressDuoRegular,
  "press-regular": SkullIconPressRegular,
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

const SkullCrossbonesVariants = {
  "duo-regular": SkullCrossbonesIconDuoRegular,
  "press-duo-regular": SkullCrossbonesIconPressDuoRegular,
  "press-regular": SkullCrossbonesIconPressRegular,
  "regular": SkullCrossbonesIconRegular,
};

export const SkullCrossbonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullCrossbonesVariants[variant as keyof typeof SkullCrossbonesVariants]
      ?? SkullCrossbonesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullCrossbonesIcon instead. */
export { SkullCrossbonesIcon as SkullCrossbones };

const SlidersVariants = {
  "duo-regular": SlidersIconDuoRegular,
  "press-duo-regular": SlidersIconPressDuoRegular,
  "press-regular": SlidersIconPressRegular,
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
  "press-duo-regular": SnowflakeIconPressDuoRegular,
  "press-regular": SnowflakeIconPressRegular,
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
  "press-duo-regular": SortIconPressDuoRegular,
  "press-regular": SortIconPressRegular,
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

const SquareVariants = {
  "duo-regular": SquareIconDuoRegular,
  "press-duo-regular": SquareIconPressDuoRegular,
  "press-regular": SquareIconPressRegular,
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

const StarVariants = {
  "duo-regular": StarIconDuoRegular,
  "press-duo-regular": StarIconPressDuoRegular,
  "press-regular": StarIconPressRegular,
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
  "press-duo-regular": StarHalfIconPressDuoRegular,
  "press-regular": StarHalfIconPressRegular,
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
  "press-duo-regular": StopIconPressDuoRegular,
  "press-regular": StopIconPressRegular,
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
  "press-duo-regular": StopwatchIconPressDuoRegular,
  "press-regular": StopwatchIconPressRegular,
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

const SuitcaseVariants = {
  "duo-regular": SuitcaseIconDuoRegular,
  "press-duo-regular": SuitcaseIconPressDuoRegular,
  "press-regular": SuitcaseIconPressRegular,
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
  "press-duo-regular": SunIconPressDuoRegular,
  "press-regular": SunIconPressRegular,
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
