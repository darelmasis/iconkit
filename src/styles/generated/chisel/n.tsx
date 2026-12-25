import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NewspaperIconRegular,
  NotdefIconRegular,
} from "../../../icons/static/chisel/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NewspaperVariants = {
  "regular": NewspaperIconRegular,
};

export const NewspaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NewspaperVariants[variant as keyof typeof NewspaperVariants]
      ?? NewspaperVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NewspaperIcon instead. */
export { NewspaperIcon as Newspaper };

const NotdefVariants = {
  "regular": NotdefIconRegular,
};

export const NotdefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotdefVariants[variant as keyof typeof NotdefVariants]
      ?? NotdefVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotdefIcon instead. */
export { NotdefIcon as Notdef };
