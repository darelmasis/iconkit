import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GamepadAltIconDuoSemibold,
  GamepadAltIconFillSemibold,
  GamepadAltIconSemibold,
  GaugeHighIconDuoSemibold,
  GaugeHighIconFillSemibold,
  GaugeHighIconSemibold,
  GaugeLowIconDuoSemibold,
  GaugeLowIconFillSemibold,
  GaugeLowIconSemibold,
  GhostIconDuoSemibold,
  GhostIconFillSemibold,
  GhostIconSemibold,
  GiftIconDuoSemibold,
  GiftIconFillSemibold,
  GiftIconSemibold,
  GlassMartiniAltIconDuoSemibold,
  GlassMartiniAltIconFillSemibold,
  GlassMartiniAltIconSemibold,
  GlobeIconDuoSemibold,
  GlobeIconFillSemibold,
  GlobeIconSemibold,
  Grid2IconDuoSemibold,
  Grid2IconFillSemibold,
  Grid2IconSemibold,
  GridRoundIconDuoSemibold,
  GridRoundIconFillSemibold,
  GridRoundIconSemibold,
} from "../../../icons/static/utility/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GamepadAltVariants = {
  "duo-semibold": GamepadAltIconDuoSemibold,
  "fill-semibold": GamepadAltIconFillSemibold,
  "semibold": GamepadAltIconSemibold,
};

export const GamepadAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GamepadAltVariants[variant as keyof typeof GamepadAltVariants]
      ?? GamepadAltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GamepadAltIcon instead. */
export { GamepadAltIcon as GamepadAlt };

const GaugeHighVariants = {
  "duo-semibold": GaugeHighIconDuoSemibold,
  "fill-semibold": GaugeHighIconFillSemibold,
  "semibold": GaugeHighIconSemibold,
};

export const GaugeHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeHighVariants[variant as keyof typeof GaugeHighVariants]
      ?? GaugeHighVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeHighIcon instead. */
export { GaugeHighIcon as GaugeHigh };

const GaugeLowVariants = {
  "duo-semibold": GaugeLowIconDuoSemibold,
  "fill-semibold": GaugeLowIconFillSemibold,
  "semibold": GaugeLowIconSemibold,
};

export const GaugeLowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeLowVariants[variant as keyof typeof GaugeLowVariants]
      ?? GaugeLowVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeLowIcon instead. */
export { GaugeLowIcon as GaugeLow };

const GhostVariants = {
  "duo-semibold": GhostIconDuoSemibold,
  "fill-semibold": GhostIconFillSemibold,
  "semibold": GhostIconSemibold,
};

export const GhostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GhostVariants[variant as keyof typeof GhostVariants]
      ?? GhostVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GhostIcon instead. */
export { GhostIcon as Ghost };

const GiftVariants = {
  "duo-semibold": GiftIconDuoSemibold,
  "fill-semibold": GiftIconFillSemibold,
  "semibold": GiftIconSemibold,
};

export const GiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftVariants[variant as keyof typeof GiftVariants]
      ?? GiftVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftIcon instead. */
export { GiftIcon as Gift };

const GlassMartiniAltVariants = {
  "duo-semibold": GlassMartiniAltIconDuoSemibold,
  "fill-semibold": GlassMartiniAltIconFillSemibold,
  "semibold": GlassMartiniAltIconSemibold,
};

export const GlassMartiniAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassMartiniAltVariants[variant as keyof typeof GlassMartiniAltVariants]
      ?? GlassMartiniAltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassMartiniAltIcon instead. */
export { GlassMartiniAltIcon as GlassMartiniAlt };

const GlobeVariants = {
  "duo-semibold": GlobeIconDuoSemibold,
  "fill-semibold": GlobeIconFillSemibold,
  "semibold": GlobeIconSemibold,
};

export const GlobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeVariants[variant as keyof typeof GlobeVariants]
      ?? GlobeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeIcon instead. */
export { GlobeIcon as Globe };

const Grid2Variants = {
  "duo-semibold": Grid2IconDuoSemibold,
  "fill-semibold": Grid2IconFillSemibold,
  "semibold": Grid2IconSemibold,
};

export const Grid2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Grid2Variants[variant as keyof typeof Grid2Variants]
      ?? Grid2Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Grid2Icon instead. */
export { Grid2Icon as Grid2 };

const GridRoundVariants = {
  "duo-semibold": GridRoundIconDuoSemibold,
  "fill-semibold": GridRoundIconFillSemibold,
  "semibold": GridRoundIconSemibold,
};

export const GridRoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridRoundVariants[variant as keyof typeof GridRoundVariants]
      ?? GridRoundVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridRoundIcon instead. */
export { GridRoundIcon as GridRound };
