import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GamepadIconDuoRegular,
  GamepadIconPressDuoRegular,
  GamepadIconPressRegular,
  GamepadIconRegular,
  GiftIconDuoRegular,
  GiftIconPressDuoRegular,
  GiftIconPressRegular,
  GiftIconRegular,
  GlassMartiniAltIconDuoRegular,
  GlassMartiniAltIconPressDuoRegular,
  GlassMartiniAltIconPressRegular,
  GlassMartiniAltIconRegular,
  GlobeIconDuoRegular,
  GlobeIconPressDuoRegular,
  GlobeIconPressRegular,
  GlobeIconRegular,
  GridIconDuoRegular,
  GridIconPressDuoRegular,
  GridIconPressRegular,
  GridIconRegular,
} from "../../../icons/static/slab/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GamepadVariants = {
  "duo-regular": GamepadIconDuoRegular,
  "press-duo-regular": GamepadIconPressDuoRegular,
  "press-regular": GamepadIconPressRegular,
  "regular": GamepadIconRegular,
};

export const GamepadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GamepadVariants[variant as keyof typeof GamepadVariants]
      ?? GamepadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GamepadIcon instead. */
export { GamepadIcon as Gamepad };

const GiftVariants = {
  "duo-regular": GiftIconDuoRegular,
  "press-duo-regular": GiftIconPressDuoRegular,
  "press-regular": GiftIconPressRegular,
  "regular": GiftIconRegular,
};

export const GiftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GiftVariants[variant as keyof typeof GiftVariants]
      ?? GiftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GiftIcon instead. */
export { GiftIcon as Gift };

const GlassMartiniAltVariants = {
  "duo-regular": GlassMartiniAltIconDuoRegular,
  "press-duo-regular": GlassMartiniAltIconPressDuoRegular,
  "press-regular": GlassMartiniAltIconPressRegular,
  "regular": GlassMartiniAltIconRegular,
};

export const GlassMartiniAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlassMartiniAltVariants[variant as keyof typeof GlassMartiniAltVariants]
      ?? GlassMartiniAltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlassMartiniAltIcon instead. */
export { GlassMartiniAltIcon as GlassMartiniAlt };

const GlobeVariants = {
  "duo-regular": GlobeIconDuoRegular,
  "press-duo-regular": GlobeIconPressDuoRegular,
  "press-regular": GlobeIconPressRegular,
  "regular": GlobeIconRegular,
};

export const GlobeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GlobeVariants[variant as keyof typeof GlobeVariants]
      ?? GlobeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GlobeIcon instead. */
export { GlobeIcon as Globe };

const GridVariants = {
  "duo-regular": GridIconDuoRegular,
  "press-duo-regular": GridIconPressDuoRegular,
  "press-regular": GridIconPressRegular,
  "regular": GridIconRegular,
};

export const GridIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GridVariants[variant as keyof typeof GridVariants]
      ?? GridVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GridIcon instead. */
export { GridIcon as Grid };
