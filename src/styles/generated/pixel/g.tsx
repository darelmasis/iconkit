import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  GameConsoleHandheldIconRegular,
  GameConsoleHandheldCrankIconRegular,
  GamepadIconRegular,
  GhostIconRegular,
  GiftIconRegular,
  GlassMartiniAltIconRegular,
  GlobeIconRegular,
  GridIconRegular,
} from "../../../icons/static/pixel/g.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const GameConsoleHandheldVariants = {
  "regular": GameConsoleHandheldIconRegular,
};

export const GameConsoleHandheldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GameConsoleHandheldVariants[variant as keyof typeof GameConsoleHandheldVariants]
      ?? GameConsoleHandheldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GameConsoleHandheldIcon instead. */
export { GameConsoleHandheldIcon as GameConsoleHandheld };

const GameConsoleHandheldCrankVariants = {
  "regular": GameConsoleHandheldCrankIconRegular,
};

export const GameConsoleHandheldCrankIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GameConsoleHandheldCrankVariants[variant as keyof typeof GameConsoleHandheldCrankVariants]
      ?? GameConsoleHandheldCrankVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GameConsoleHandheldCrankIcon instead. */
export { GameConsoleHandheldCrankIcon as GameConsoleHandheldCrank };

const GamepadVariants = {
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

const GhostVariants = {
  "regular": GhostIconRegular,
};

export const GhostIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = GhostVariants[variant as keyof typeof GhostVariants]
      ?? GhostVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use GhostIcon instead. */
export { GhostIcon as Ghost };

const GiftVariants = {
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
