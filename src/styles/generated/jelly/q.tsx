import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QuestionIconDuoRegular,
  QuestionIconFillRegular,
  QuestionIconRegular,
  QuoteLeftIconDuoRegular,
  QuoteLeftIconFillRegular,
  QuoteLeftIconRegular,
} from "../../../icons/static/jelly/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QuestionVariants = {
  "duo-regular": QuestionIconDuoRegular,
  "fill-regular": QuestionIconFillRegular,
  "regular": QuestionIconRegular,
};

export const QuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuestionVariants[variant as keyof typeof QuestionVariants]
      ?? QuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuestionIcon instead. */
export { QuestionIcon as Question };

const QuoteLeftVariants = {
  "duo-regular": QuoteLeftIconDuoRegular,
  "fill-regular": QuoteLeftIconFillRegular,
  "regular": QuoteLeftIconRegular,
};

export const QuoteLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuoteLeftVariants[variant as keyof typeof QuoteLeftVariants]
      ?? QuoteLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuoteLeftIcon instead. */
export { QuoteLeftIcon as QuoteLeft };
