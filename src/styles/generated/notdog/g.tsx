import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GIconDuoSolid,
  GIconSolid,
  GamepadIconDuoSolid,
  GamepadIconSolid,
  GiftIconDuoSolid,
  GiftIconSolid,
  GlassMartiniAltIconDuoSolid,
  GlassMartiniAltIconSolid,
  GlobeIconDuoSolid,
  GlobeIconSolid,
  GridIconDuoSolid,
  GridIconSolid,
} from "../../../icons/static/notdog/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GVariants = {
  "duo-solid": GIconDuoSolid,
  "solid": GIconSolid,
};

export const GIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GVariants[variant as keyof typeof GVariants]
      ?? GVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GIcon instead. */
export { GIcon as G };

const GamepadVariants = {
  "duo-solid": GamepadIconDuoSolid,
  "solid": GamepadIconSolid,
};

export const GamepadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GamepadVariants[variant as keyof typeof GamepadVariants]
      ?? GamepadVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GamepadIcon instead. */
export { GamepadIcon as Gamepad };

const GiftVariants = {
  "duo-solid": GiftIconDuoSolid,
  "solid": GiftIconSolid,
};

export const GiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftVariants[variant as keyof typeof GiftVariants]
      ?? GiftVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftIcon instead. */
export { GiftIcon as Gift };

const GlassMartiniAltVariants = {
  "duo-solid": GlassMartiniAltIconDuoSolid,
  "solid": GlassMartiniAltIconSolid,
};

export const GlassMartiniAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassMartiniAltVariants[variant as keyof typeof GlassMartiniAltVariants]
      ?? GlassMartiniAltVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassMartiniAltIcon instead. */
export { GlassMartiniAltIcon as GlassMartiniAlt };

const GlobeVariants = {
  "duo-solid": GlobeIconDuoSolid,
  "solid": GlobeIconSolid,
};

export const GlobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeVariants[variant as keyof typeof GlobeVariants]
      ?? GlobeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeIcon instead. */
export { GlobeIcon as Globe };

const GridVariants = {
  "duo-solid": GridIconDuoSolid,
  "solid": GridIconSolid,
};

export const GridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridVariants[variant as keyof typeof GridVariants]
      ?? GridVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridIcon instead. */
export { GridIcon as Grid };
