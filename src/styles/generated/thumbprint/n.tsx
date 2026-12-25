import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NewspaperIconLight,
  NotdefIconLight,
} from "../../../icons/static/thumbprint/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NewspaperVariants = {
  "light": NewspaperIconLight,
};

export const NewspaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NewspaperVariants[variant as keyof typeof NewspaperVariants]
      ?? NewspaperVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NewspaperIcon instead. */
export { NewspaperIcon as Newspaper };

const NotdefVariants = {
  "light": NotdefIconLight,
};

export const NotdefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotdefVariants[variant as keyof typeof NotdefVariants]
      ?? NotdefVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotdefIcon instead. */
export { NotdefIcon as Notdef };
