import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KeyIconDuoSemibold,
  KeyIconFillSemibold,
  KeyIconSemibold,
  KeyboardIconDuoSemibold,
  KeyboardIconFillSemibold,
  KeyboardIconSemibold,
} from "../../../icons/static/utility/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KeyVariants = {
  "duo-semibold": KeyIconDuoSemibold,
  "fill-semibold": KeyIconFillSemibold,
  "semibold": KeyIconSemibold,
};

export const KeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyVariants[variant as keyof typeof KeyVariants]
      ?? KeyVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyIcon instead. */
export { KeyIcon as Key };

const KeyboardVariants = {
  "duo-semibold": KeyboardIconDuoSemibold,
  "fill-semibold": KeyboardIconFillSemibold,
  "semibold": KeyboardIconSemibold,
};

export const KeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyboardVariants[variant as keyof typeof KeyboardVariants]
      ?? KeyboardVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyboardIcon instead. */
export { KeyboardIcon as Keyboard };
