import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KeyIconDuoSolid,
  KeyIconSolid,
} from "../../../icons/static/notdog/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KeyVariants = {
  "duo-solid": KeyIconDuoSolid,
  "solid": KeyIconSolid,
};

export const KeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = KeyVariants[variant as keyof typeof KeyVariants]
      ?? KeyVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use KeyIcon instead. */
export { KeyIcon as Key };
