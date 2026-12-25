import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KeyIconLight,
} from "../../../icons/static/thumbprint/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KeyVariants = {
  "light": KeyIconLight,
};

export const KeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyVariants[variant as keyof typeof KeyVariants]
      ?? KeyVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyIcon instead. */
export { KeyIcon as Key };
