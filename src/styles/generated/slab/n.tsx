import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NewspaperIconDuoRegular,
  NewspaperIconPressDuoRegular,
  NewspaperIconPressRegular,
  NewspaperIconRegular,
  NotdefIconDuoRegular,
  NotdefIconPressDuoRegular,
  NotdefIconPressRegular,
  NotdefIconRegular,
} from "../../../icons/static/slab/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NewspaperVariants = {
  "duo-regular": NewspaperIconDuoRegular,
  "press-duo-regular": NewspaperIconPressDuoRegular,
  "press-regular": NewspaperIconPressRegular,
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
  "duo-regular": NotdefIconDuoRegular,
  "press-duo-regular": NotdefIconPressDuoRegular,
  "press-regular": NotdefIconPressRegular,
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
