import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QuestionIconDuoSolid,
  QuestionIconSolid,
  QuoteLeftIconDuoSolid,
  QuoteLeftIconSolid,
} from "../../../icons/static/notdog/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QuestionVariants = {
  "duo-solid": QuestionIconDuoSolid,
  "solid": QuestionIconSolid,
};

export const QuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuestionVariants[variant as keyof typeof QuestionVariants]
      ?? QuestionVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuestionIcon instead. */
export { QuestionIcon as Question };

const QuoteLeftVariants = {
  "duo-solid": QuoteLeftIconDuoSolid,
  "solid": QuoteLeftIconSolid,
};

export const QuoteLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuoteLeftVariants[variant as keyof typeof QuoteLeftVariants]
      ?? QuoteLeftVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuoteLeftIcon instead. */
export { QuoteLeftIcon as QuoteLeft };
