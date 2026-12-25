import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NewspaperIconDuoSemibold,
  NewspaperIconFillSemibold,
  NewspaperIconSemibold,
  NotdefIconDuoSemibold,
  NotdefIconFillSemibold,
  NotdefIconSemibold,
} from "../../../icons/static/utility/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NewspaperVariants = {
  "duo-semibold": NewspaperIconDuoSemibold,
  "fill-semibold": NewspaperIconFillSemibold,
  "semibold": NewspaperIconSemibold,
};

export const NewspaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NewspaperVariants[variant as keyof typeof NewspaperVariants]
      ?? NewspaperVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NewspaperIcon instead. */
export { NewspaperIcon as Newspaper };

const NotdefVariants = {
  "duo-semibold": NotdefIconDuoSemibold,
  "fill-semibold": NotdefIconFillSemibold,
  "semibold": NotdefIconSemibold,
};

export const NotdefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotdefVariants[variant as keyof typeof NotdefVariants]
      ?? NotdefVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotdefIcon instead. */
export { NotdefIcon as Notdef };
