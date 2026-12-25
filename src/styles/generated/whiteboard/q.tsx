import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QuestionIconSemibold,
  QuotesIconSemibold,
} from "../../../icons/static/whiteboard/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QuestionVariants = {
  "semibold": QuestionIconSemibold,
};

export const QuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuestionVariants[variant as keyof typeof QuestionVariants]
      ?? QuestionVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuestionIcon instead. */
export { QuestionIcon as Question };

const QuotesVariants = {
  "semibold": QuotesIconSemibold,
};

export const QuotesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuotesVariants[variant as keyof typeof QuotesVariants]
      ?? QuotesVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuotesIcon instead. */
export { QuotesIcon as Quotes };
