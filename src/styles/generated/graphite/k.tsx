import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KeyIconThin,
} from "../../../icons/static/graphite/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KeyVariants = {
  "thin": KeyIconThin,
};

export const KeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyVariants[variant as keyof typeof KeyVariants]
      ?? KeyVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyIcon instead. */
export { KeyIcon as Key };
