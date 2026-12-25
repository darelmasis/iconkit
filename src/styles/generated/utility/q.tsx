import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QuestionIconDuoSemibold,
  QuestionIconFillSemibold,
  QuestionIconSemibold,
  QuotesIconDuoSemibold,
  QuotesIconFillSemibold,
  QuotesIconSemibold,
} from "../../../icons/static/utility/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QuestionVariants = {
  "duo-semibold": QuestionIconDuoSemibold,
  "fill-semibold": QuestionIconFillSemibold,
  "semibold": QuestionIconSemibold,
};

export const QuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuestionVariants[variant as keyof typeof QuestionVariants]
      ?? QuestionVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuestionIcon instead. */
export { QuestionIcon as Question };

const QuotesVariants = {
  "duo-semibold": QuotesIconDuoSemibold,
  "fill-semibold": QuotesIconFillSemibold,
  "semibold": QuotesIconSemibold,
};

export const QuotesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuotesVariants[variant as keyof typeof QuotesVariants]
      ?? QuotesVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuotesIcon instead. */
export { QuotesIcon as Quotes };
