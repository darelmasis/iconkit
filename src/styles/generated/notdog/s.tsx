import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ShareAltIconDuoSolid,
  ShareAltIconSolid,
  ShieldIconDuoSolid,
  ShieldIconSolid,
  ShipIconDuoSolid,
  ShipIconSolid,
  ShirtIconDuoSolid,
  ShirtIconSolid,
  ShopIconDuoSolid,
  ShopIconSolid,
  SignalAltIconDuoSolid,
  SignalAltIconSolid,
  SignalAlt1IconDuoSolid,
  SignalAlt1IconSolid,
  SignalAlt2IconDuoSolid,
  SignalAlt2IconSolid,
  SignalAlt3IconDuoSolid,
  SignalAlt3IconSolid,
  SignalAltSlashIconDuoSolid,
  SignalAltSlashIconSolid,
  SkullIconDuoSolid,
  SkullIconSolid,
  SlidersIconDuoSolid,
  SlidersIconSolid,
  SnowflakeIconDuoSolid,
  SnowflakeIconSolid,
  SortIconDuoSolid,
  SortIconSolid,
  SquareIconDuoSolid,
  SquareIconSolid,
  StarIconDuoSolid,
  StarIconSolid,
  StarHalfIconDuoSolid,
  StarHalfIconSolid,
  StopIconDuoSolid,
  StopIconSolid,
  StopwatchIconDuoSolid,
  StopwatchIconSolid,
  SuitcaseIconDuoSolid,
  SuitcaseIconSolid,
  SunIconDuoSolid,
  SunIconSolid,
} from "../../../icons/static/notdog/s.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ShareAltVariants = {
  "duo-solid": ShareAltIconDuoSolid,
  "solid": ShareAltIconSolid,
};

export const ShareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShareAltVariants[variant as keyof typeof ShareAltVariants]
      ?? ShareAltVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShareAltIcon instead. */
export { ShareAltIcon as ShareAlt };

const ShieldVariants = {
  "duo-solid": ShieldIconDuoSolid,
  "solid": ShieldIconSolid,
};

export const ShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldVariants[variant as keyof typeof ShieldVariants]
      ?? ShieldVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldIcon instead. */
export { ShieldIcon as Shield };

const ShipVariants = {
  "duo-solid": ShipIconDuoSolid,
  "solid": ShipIconSolid,
};

export const ShipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShipVariants[variant as keyof typeof ShipVariants]
      ?? ShipVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShipIcon instead. */
export { ShipIcon as Ship };

const ShirtVariants = {
  "duo-solid": ShirtIconDuoSolid,
  "solid": ShirtIconSolid,
};

export const ShirtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtVariants[variant as keyof typeof ShirtVariants]
      ?? ShirtVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtIcon instead. */
export { ShirtIcon as Shirt };

const ShopVariants = {
  "duo-solid": ShopIconDuoSolid,
  "solid": ShopIconSolid,
};

export const ShopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShopVariants[variant as keyof typeof ShopVariants]
      ?? ShopVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShopIcon instead. */
export { ShopIcon as Shop };

const SignalAltVariants = {
  "duo-solid": SignalAltIconDuoSolid,
  "solid": SignalAltIconSolid,
};

export const SignalAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAltVariants[variant as keyof typeof SignalAltVariants]
      ?? SignalAltVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAltIcon instead. */
export { SignalAltIcon as SignalAlt };

const SignalAlt1Variants = {
  "duo-solid": SignalAlt1IconDuoSolid,
  "solid": SignalAlt1IconSolid,
};

export const SignalAlt1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt1Variants[variant as keyof typeof SignalAlt1Variants]
      ?? SignalAlt1Variants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt1Icon instead. */
export { SignalAlt1Icon as SignalAlt1 };

const SignalAlt2Variants = {
  "duo-solid": SignalAlt2IconDuoSolid,
  "solid": SignalAlt2IconSolid,
};

export const SignalAlt2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt2Variants[variant as keyof typeof SignalAlt2Variants]
      ?? SignalAlt2Variants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt2Icon instead. */
export { SignalAlt2Icon as SignalAlt2 };

const SignalAlt3Variants = {
  "duo-solid": SignalAlt3IconDuoSolid,
  "solid": SignalAlt3IconSolid,
};

export const SignalAlt3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAlt3Variants[variant as keyof typeof SignalAlt3Variants]
      ?? SignalAlt3Variants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAlt3Icon instead. */
export { SignalAlt3Icon as SignalAlt3 };

const SignalAltSlashVariants = {
  "duo-solid": SignalAltSlashIconDuoSolid,
  "solid": SignalAltSlashIconSolid,
};

export const SignalAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAltSlashVariants[variant as keyof typeof SignalAltSlashVariants]
      ?? SignalAltSlashVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAltSlashIcon instead. */
export { SignalAltSlashIcon as SignalAltSlash };

const SkullVariants = {
  "duo-solid": SkullIconDuoSolid,
  "solid": SkullIconSolid,
};

export const SkullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullVariants[variant as keyof typeof SkullVariants]
      ?? SkullVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullIcon instead. */
export { SkullIcon as Skull };

const SlidersVariants = {
  "duo-solid": SlidersIconDuoSolid,
  "solid": SlidersIconSolid,
};

export const SlidersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersVariants[variant as keyof typeof SlidersVariants]
      ?? SlidersVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersIcon instead. */
export { SlidersIcon as Sliders };

const SnowflakeVariants = {
  "duo-solid": SnowflakeIconDuoSolid,
  "solid": SnowflakeIconSolid,
};

export const SnowflakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowflakeVariants[variant as keyof typeof SnowflakeVariants]
      ?? SnowflakeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowflakeIcon instead. */
export { SnowflakeIcon as Snowflake };

const SortVariants = {
  "duo-solid": SortIconDuoSolid,
  "solid": SortIconSolid,
};

export const SortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SortVariants[variant as keyof typeof SortVariants]
      ?? SortVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SortIcon instead. */
export { SortIcon as Sort };

const SquareVariants = {
  "duo-solid": SquareIconDuoSolid,
  "solid": SquareIconSolid,
};

export const SquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareVariants[variant as keyof typeof SquareVariants]
      ?? SquareVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareIcon instead. */
export { SquareIcon as Square };

const StarVariants = {
  "duo-solid": StarIconDuoSolid,
  "solid": StarIconSolid,
};

export const StarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarVariants[variant as keyof typeof StarVariants]
      ?? StarVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarIcon instead. */
export { StarIcon as Star };

const StarHalfVariants = {
  "duo-solid": StarHalfIconDuoSolid,
  "solid": StarHalfIconSolid,
};

export const StarHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarHalfVariants[variant as keyof typeof StarHalfVariants]
      ?? StarHalfVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarHalfIcon instead. */
export { StarHalfIcon as StarHalf };

const StopVariants = {
  "duo-solid": StopIconDuoSolid,
  "solid": StopIconSolid,
};

export const StopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopVariants[variant as keyof typeof StopVariants]
      ?? StopVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopIcon instead. */
export { StopIcon as Stop };

const StopwatchVariants = {
  "duo-solid": StopwatchIconDuoSolid,
  "solid": StopwatchIconSolid,
};

export const StopwatchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopwatchVariants[variant as keyof typeof StopwatchVariants]
      ?? StopwatchVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopwatchIcon instead. */
export { StopwatchIcon as Stopwatch };

const SuitcaseVariants = {
  "duo-solid": SuitcaseIconDuoSolid,
  "solid": SuitcaseIconSolid,
};

export const SuitcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SuitcaseVariants[variant as keyof typeof SuitcaseVariants]
      ?? SuitcaseVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SuitcaseIcon instead. */
export { SuitcaseIcon as Suitcase };

const SunVariants = {
  "duo-solid": SunIconDuoSolid,
  "solid": SunIconSolid,
};

export const SunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunVariants[variant as keyof typeof SunVariants]
      ?? SunVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunIcon instead. */
export { SunIcon as Sun };
