import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GamepadIconSolid,
  GiftIconSolid,
  GlassCitrusIconSolid,
  GlassMartiniAltIconSolid,
  GlobeIconSolid,
  GridIconSolid,
} from "../../../icons/static/mosaic/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GamepadVariants = {
  "solid": GamepadIconSolid,
};

export const GamepadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GamepadVariants[variant as keyof typeof GamepadVariants]
      ?? GamepadVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GamepadIcon instead. */
export { GamepadIcon as Gamepad };

const GiftVariants = {
  "solid": GiftIconSolid,
};

export const GiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftVariants[variant as keyof typeof GiftVariants]
      ?? GiftVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftIcon instead. */
export { GiftIcon as Gift };

const GlassCitrusVariants = {
  "solid": GlassCitrusIconSolid,
};

export const GlassCitrusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassCitrusVariants[variant as keyof typeof GlassCitrusVariants]
      ?? GlassCitrusVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassCitrusIcon instead. */
export { GlassCitrusIcon as GlassCitrus };

const GlassMartiniAltVariants = {
  "solid": GlassMartiniAltIconSolid,
};

export const GlassMartiniAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassMartiniAltVariants[variant as keyof typeof GlassMartiniAltVariants]
      ?? GlassMartiniAltVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassMartiniAltIcon instead. */
export { GlassMartiniAltIcon as GlassMartiniAlt };

const GlobeVariants = {
  "solid": GlobeIconSolid,
};

export const GlobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeVariants[variant as keyof typeof GlobeVariants]
      ?? GlobeVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeIcon instead. */
export { GlobeIcon as Globe };

const GridVariants = {
  "solid": GridIconSolid,
};

export const GridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridVariants[variant as keyof typeof GridVariants]
      ?? GridVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridIcon instead. */
export { GridIcon as Grid };
