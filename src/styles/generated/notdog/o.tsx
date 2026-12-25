import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  OIconDuoSolid,
  OIconSolid,
} from "../../../icons/static/notdog/o.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const OVariants = {
  "duo-solid": OIconDuoSolid,
  "solid": OIconSolid,
};

export const OIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = OVariants[variant as keyof typeof OVariants]
      ?? OVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use OIcon instead. */
export { OIcon as O };
