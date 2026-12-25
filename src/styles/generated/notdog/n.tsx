import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  NIconDuoSolid,
  NIconSolid,
  NewspaperIconDuoSolid,
  NewspaperIconSolid,
  NotdefIconDuoSolid,
  NotdefIconSolid,
} from "../../../icons/static/notdog/n.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const NVariants = {
  "duo-solid": NIconDuoSolid,
  "solid": NIconSolid,
};

export const NIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NVariants[variant as keyof typeof NVariants]
      ?? NVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NIcon instead. */
export { NIcon as N };

const NewspaperVariants = {
  "duo-solid": NewspaperIconDuoSolid,
  "solid": NewspaperIconSolid,
};

export const NewspaperIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NewspaperVariants[variant as keyof typeof NewspaperVariants]
      ?? NewspaperVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NewspaperIcon instead. */
export { NewspaperIcon as Newspaper };

const NotdefVariants = {
  "duo-solid": NotdefIconDuoSolid,
  "solid": NotdefIconSolid,
};

export const NotdefIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = NotdefVariants[variant as keyof typeof NotdefVariants]
      ?? NotdefVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use NotdefIcon instead. */
export { NotdefIcon as Notdef };
