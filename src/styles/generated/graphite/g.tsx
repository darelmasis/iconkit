import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GamepadIconThin,
  GiftIconThin,
  GlassMartiniAltIconThin,
  GlobeIconThin,
  GridIconThin,
} from "../../../icons/static/graphite/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GamepadVariants = {
  "thin": GamepadIconThin,
};

export const GamepadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GamepadVariants[variant as keyof typeof GamepadVariants]
      ?? GamepadVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GamepadIcon instead. */
export { GamepadIcon as Gamepad };

const GiftVariants = {
  "thin": GiftIconThin,
};

export const GiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftVariants[variant as keyof typeof GiftVariants]
      ?? GiftVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftIcon instead. */
export { GiftIcon as Gift };

const GlassMartiniAltVariants = {
  "thin": GlassMartiniAltIconThin,
};

export const GlassMartiniAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassMartiniAltVariants[variant as keyof typeof GlassMartiniAltVariants]
      ?? GlassMartiniAltVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassMartiniAltIcon instead. */
export { GlassMartiniAltIcon as GlassMartiniAlt };

const GlobeVariants = {
  "thin": GlobeIconThin,
};

export const GlobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeVariants[variant as keyof typeof GlobeVariants]
      ?? GlobeVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeIcon instead. */
export { GlobeIcon as Globe };

const GridVariants = {
  "thin": GridIconThin,
};

export const GridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridVariants[variant as keyof typeof GridVariants]
      ?? GridVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridIcon instead. */
export { GridIcon as Grid };
