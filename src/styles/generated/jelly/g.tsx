import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GamepadIconDuoRegular,
  GamepadIconFillRegular,
  GamepadIconRegular,
  GiftIconDuoRegular,
  GiftIconFillRegular,
  GiftIconRegular,
  GlassMartiniAltIconDuoRegular,
  GlassMartiniAltIconFillRegular,
  GlassMartiniAltIconRegular,
  GlobeIconDuoRegular,
  GlobeIconFillRegular,
  GlobeIconRegular,
  GridIconDuoRegular,
  GridIconFillRegular,
  GridIconRegular,
} from "../../../icons/static/jelly/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GamepadVariants = {
  "duo-regular": GamepadIconDuoRegular,
  "fill-regular": GamepadIconFillRegular,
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
  "fill-regular": GiftIconFillRegular,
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
  "fill-regular": GlassMartiniAltIconFillRegular,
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
  "fill-regular": GlobeIconFillRegular,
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
  "fill-regular": GridIconFillRegular,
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
