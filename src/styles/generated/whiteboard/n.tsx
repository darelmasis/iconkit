import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NewspaperIconSemibold,
  NotdefIconSemibold,
} from "../../../icons/static/whiteboard/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NewspaperVariants = {
  "semibold": NewspaperIconSemibold,
};

export const NewspaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NewspaperVariants[variant as keyof typeof NewspaperVariants]
      ?? NewspaperVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NewspaperIcon instead. */
export { NewspaperIcon as Newspaper };

const NotdefVariants = {
  "semibold": NotdefIconSemibold,
};

export const NotdefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotdefVariants[variant as keyof typeof NotdefVariants]
      ?? NotdefVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotdefIcon instead. */
export { NotdefIcon as Notdef };
