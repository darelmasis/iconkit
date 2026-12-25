import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KeyIconRegular,
  KeyboardIconRegular,
} from "../../../icons/static/pixel/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KeyVariants = {
  "regular": KeyIconRegular,
};

export const KeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyVariants[variant as keyof typeof KeyVariants]
      ?? KeyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyIcon instead. */
export { KeyIcon as Key };

const KeyboardVariants = {
  "regular": KeyboardIconRegular,
};

export const KeyboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyboardVariants[variant as keyof typeof KeyboardVariants]
      ?? KeyboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyboardIcon instead. */
export { KeyboardIcon as Keyboard };
