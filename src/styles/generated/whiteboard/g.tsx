import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GamepadAltIconSemibold,
  GaugeHighIconSemibold,
  GhostIconSemibold,
  GiftIconSemibold,
  GlassMartiniAltIconSemibold,
  GlobeIconSemibold,
  GridIconSemibold,
  GridRoundIconSemibold,
} from "../../../icons/static/whiteboard/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GamepadAltVariants = {
  "semibold": GamepadAltIconSemibold,
};

export const GamepadAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GamepadAltVariants[variant as keyof typeof GamepadAltVariants]
      ?? GamepadAltVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GamepadAltIcon instead. */
export { GamepadAltIcon as GamepadAlt };

const GaugeHighVariants = {
  "semibold": GaugeHighIconSemibold,
};

export const GaugeHighIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GaugeHighVariants[variant as keyof typeof GaugeHighVariants]
      ?? GaugeHighVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GaugeHighIcon instead. */
export { GaugeHighIcon as GaugeHigh };

const GhostVariants = {
  "semibold": GhostIconSemibold,
};

export const GhostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GhostVariants[variant as keyof typeof GhostVariants]
      ?? GhostVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GhostIcon instead. */
export { GhostIcon as Ghost };

const GiftVariants = {
  "semibold": GiftIconSemibold,
};

export const GiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftVariants[variant as keyof typeof GiftVariants]
      ?? GiftVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftIcon instead. */
export { GiftIcon as Gift };

const GlassMartiniAltVariants = {
  "semibold": GlassMartiniAltIconSemibold,
};

export const GlassMartiniAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassMartiniAltVariants[variant as keyof typeof GlassMartiniAltVariants]
      ?? GlassMartiniAltVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassMartiniAltIcon instead. */
export { GlassMartiniAltIcon as GlassMartiniAlt };

const GlobeVariants = {
  "semibold": GlobeIconSemibold,
};

export const GlobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeVariants[variant as keyof typeof GlobeVariants]
      ?? GlobeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeIcon instead. */
export { GlobeIcon as Globe };

const GridVariants = {
  "semibold": GridIconSemibold,
};

export const GridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridVariants[variant as keyof typeof GridVariants]
      ?? GridVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridIcon instead. */
export { GridIcon as Grid };

const GridRoundVariants = {
  "semibold": GridRoundIconSemibold,
};

export const GridRoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridRoundVariants[variant as keyof typeof GridRoundVariants]
      ?? GridRoundVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridRoundIcon instead. */
export { GridRoundIcon as GridRound };
