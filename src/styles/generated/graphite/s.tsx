import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ShareAltIconThin,
  ShieldIconThin,
  ShipIconThin,
  ShirtIconThin,
  ShopIconThin,
  SignalAltIconThin,
  SirenOnIconThin,
  SkullIconThin,
  SkullCrossbonesIconThin,
  SlidersIconThin,
  SnowflakeIconThin,
  SortIconThin,
  SquareIconThin,
  StarIconThin,
  StarHalfIconThin,
  StopIconThin,
  StopwatchIconThin,
  SuitcaseIconThin,
  SunIconThin,
} from "../../../icons/static/graphite/s.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ShareAltVariants = {
  "thin": ShareAltIconThin,
};

export const ShareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShareAltVariants[variant as keyof typeof ShareAltVariants]
      ?? ShareAltVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShareAltIcon instead. */
export { ShareAltIcon as ShareAlt };

const ShieldVariants = {
  "thin": ShieldIconThin,
};

export const ShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldVariants[variant as keyof typeof ShieldVariants]
      ?? ShieldVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldIcon instead. */
export { ShieldIcon as Shield };

const ShipVariants = {
  "thin": ShipIconThin,
};

export const ShipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShipVariants[variant as keyof typeof ShipVariants]
      ?? ShipVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShipIcon instead. */
export { ShipIcon as Ship };

const ShirtVariants = {
  "thin": ShirtIconThin,
};

export const ShirtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtVariants[variant as keyof typeof ShirtVariants]
      ?? ShirtVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtIcon instead. */
export { ShirtIcon as Shirt };

const ShopVariants = {
  "thin": ShopIconThin,
};

export const ShopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShopVariants[variant as keyof typeof ShopVariants]
      ?? ShopVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShopIcon instead. */
export { ShopIcon as Shop };

const SignalAltVariants = {
  "thin": SignalAltIconThin,
};

export const SignalAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalAltVariants[variant as keyof typeof SignalAltVariants]
      ?? SignalAltVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalAltIcon instead. */
export { SignalAltIcon as SignalAlt };

const SirenOnVariants = {
  "thin": SirenOnIconThin,
};

export const SirenOnIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SirenOnVariants[variant as keyof typeof SirenOnVariants]
      ?? SirenOnVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SirenOnIcon instead. */
export { SirenOnIcon as SirenOn };

const SkullVariants = {
  "thin": SkullIconThin,
};

export const SkullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullVariants[variant as keyof typeof SkullVariants]
      ?? SkullVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullIcon instead. */
export { SkullIcon as Skull };

const SkullCrossbonesVariants = {
  "thin": SkullCrossbonesIconThin,
};

export const SkullCrossbonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullCrossbonesVariants[variant as keyof typeof SkullCrossbonesVariants]
      ?? SkullCrossbonesVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullCrossbonesIcon instead. */
export { SkullCrossbonesIcon as SkullCrossbones };

const SlidersVariants = {
  "thin": SlidersIconThin,
};

export const SlidersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersVariants[variant as keyof typeof SlidersVariants]
      ?? SlidersVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersIcon instead. */
export { SlidersIcon as Sliders };

const SnowflakeVariants = {
  "thin": SnowflakeIconThin,
};

export const SnowflakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowflakeVariants[variant as keyof typeof SnowflakeVariants]
      ?? SnowflakeVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowflakeIcon instead. */
export { SnowflakeIcon as Snowflake };

const SortVariants = {
  "thin": SortIconThin,
};

export const SortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SortVariants[variant as keyof typeof SortVariants]
      ?? SortVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SortIcon instead. */
export { SortIcon as Sort };

const SquareVariants = {
  "thin": SquareIconThin,
};

export const SquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareVariants[variant as keyof typeof SquareVariants]
      ?? SquareVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareIcon instead. */
export { SquareIcon as Square };

const StarVariants = {
  "thin": StarIconThin,
};

export const StarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarVariants[variant as keyof typeof StarVariants]
      ?? StarVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarIcon instead. */
export { StarIcon as Star };

const StarHalfVariants = {
  "thin": StarHalfIconThin,
};

export const StarHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarHalfVariants[variant as keyof typeof StarHalfVariants]
      ?? StarHalfVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarHalfIcon instead. */
export { StarHalfIcon as StarHalf };

const StopVariants = {
  "thin": StopIconThin,
};

export const StopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopVariants[variant as keyof typeof StopVariants]
      ?? StopVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopIcon instead. */
export { StopIcon as Stop };

const StopwatchVariants = {
  "thin": StopwatchIconThin,
};

export const StopwatchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopwatchVariants[variant as keyof typeof StopwatchVariants]
      ?? StopwatchVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopwatchIcon instead. */
export { StopwatchIcon as Stopwatch };

const SuitcaseVariants = {
  "thin": SuitcaseIconThin,
};

export const SuitcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SuitcaseVariants[variant as keyof typeof SuitcaseVariants]
      ?? SuitcaseVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SuitcaseIcon instead. */
export { SuitcaseIcon as Suitcase };

const SunVariants = {
  "thin": SunIconThin,
};

export const SunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunVariants[variant as keyof typeof SunVariants]
      ?? SunVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunIcon instead. */
export { SunIcon as Sun };
