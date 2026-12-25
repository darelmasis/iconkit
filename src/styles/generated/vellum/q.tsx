import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QuestionIconSolid,
  QuoteLeftIconSolid,
  QuotesIconSolid,
} from "../../../icons/static/vellum/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QuestionVariants = {
  "solid": QuestionIconSolid,
};

export const QuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuestionVariants[variant as keyof typeof QuestionVariants]
      ?? QuestionVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuestionIcon instead. */
export { QuestionIcon as Question };

const QuoteLeftVariants = {
  "solid": QuoteLeftIconSolid,
};

export const QuoteLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuoteLeftVariants[variant as keyof typeof QuoteLeftVariants]
      ?? QuoteLeftVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuoteLeftIcon instead. */
export { QuoteLeftIcon as QuoteLeft };

const QuotesVariants = {
  "solid": QuotesIconSolid,
};

export const QuotesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuotesVariants[variant as keyof typeof QuotesVariants]
      ?? QuotesVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuotesIcon instead. */
export { QuotesIcon as Quotes };
