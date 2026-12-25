import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ShareAltIconRegular,
  ShieldIconRegular,
  ShipIconRegular,
  ShirtIconRegular,
  ShopIconRegular,
  SignalIconRegular,
  SignalAltIconRegular,
  SignalAlt1IconRegular,
  SignalAlt2IconRegular,
  SignalAlt3IconRegular,
  SkullIconRegular,
  SlidersIconRegular,
  SnowflakeIconRegular,
  SortIconRegular,
  SquareIconRegular,
  StarIconRegular,
  StarHalfIconRegular,
  StopIconRegular,
  StopwatchIconRegular,
  SuitcaseIconRegular,
  SunIconRegular,
} from "../../../icons/static/pixel/s.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ShareAltVariants = {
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

const SkullVariants = {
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
