import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QuestionIconDuoRegular,
  QuestionIconPressDuoRegular,
  QuestionIconPressRegular,
  QuestionIconRegular,
  QuoteLeftIconDuoRegular,
  QuoteLeftIconPressDuoRegular,
  QuoteLeftIconPressRegular,
  QuoteLeftIconRegular,
} from "../../../icons/static/slab/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QuestionVariants = {
  "duo-regular": QuestionIconDuoRegular,
  "press-duo-regular": QuestionIconPressDuoRegular,
  "press-regular": QuestionIconPressRegular,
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
  "press-duo-regular": QuoteLeftIconPressDuoRegular,
  "press-regular": QuoteLeftIconPressRegular,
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
