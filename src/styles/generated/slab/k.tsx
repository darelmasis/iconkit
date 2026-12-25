import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  KeyIconDuoRegular,
  KeyIconPressDuoRegular,
  KeyIconPressRegular,
  KeyIconRegular,
} from "../../../icons/static/slab/k.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const KeyVariants = {
  "duo-regular": KeyIconDuoRegular,
  "press-duo-regular": KeyIconPressDuoRegular,
  "press-regular": KeyIconPressRegular,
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
