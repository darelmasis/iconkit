import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KeyIconSemibold,
  KeyboardIconSemibold,
} from "../../../icons/static/whiteboard/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KeyVariants = {
  "semibold": KeyIconSemibold,
};

export const KeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyVariants[variant as keyof typeof KeyVariants]
      ?? KeyVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyIcon instead. */
export { KeyIcon as Key };

const KeyboardVariants = {
  "semibold": KeyboardIconSemibold,
};

export const KeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyboardVariants[variant as keyof typeof KeyboardVariants]
      ?? KeyboardVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyboardIcon instead. */
export { KeyboardIcon as Keyboard };
