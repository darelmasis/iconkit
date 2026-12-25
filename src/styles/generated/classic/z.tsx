import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ZIconLight,
  ZIconRegular,
  ZIconSolid,
  ZIconThin,
} from "../../../icons/static/classic/z.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ZVariants = {
  "light": ZIconLight,
  "regular": ZIconRegular,
  "solid": ZIconSolid,
  "thin": ZIconThin,
};

export const ZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ZVariants[variant as keyof typeof ZVariants]
      ?? ZVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ZIcon instead. */
export { ZIcon as Z };
