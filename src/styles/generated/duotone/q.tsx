import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QIconLight,
  QIconRegular,
  QIconThin,
  QrcodeIconDefault,
  QrcodeIconLight,
  QrcodeIconRegular,
  QrcodeIconThin,
  QrcodeReadIconDefault,
  QrcodeReadIconLight,
  QrcodeReadIconRegular,
  QrcodeReadIconThin,
  QuestionIconDefault,
  QuestionIconLight,
  QuestionIconRegular,
  QuestionIconThin,
  QuestionSquareIconDefault,
  QuestionSquareIconLight,
  QuestionSquareIconRegular,
  QuestionSquareIconThin,
  QuoteLeftIconDefault,
  QuoteLeftIconLight,
  QuoteLeftIconRegular,
  QuoteLeftIconThin,
  QuoteRightIconDefault,
  QuoteRightIconLight,
  QuoteRightIconRegular,
  QuoteRightIconThin,
  QuotesIconDefault,
  QuotesIconLight,
  QuotesIconRegular,
  QuotesIconThin,
} from "../../../icons/static/duotone/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QVariants = {
  "light": QIconLight,
  "regular": QIconRegular,
  "thin": QIconThin,
};

export const QIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QVariants[variant as keyof typeof QVariants]
      ?? QVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QIcon instead. */
export { QIcon as Q };

const QrcodeVariants = {
  "default": QrcodeIconDefault,
  "light": QrcodeIconLight,
  "regular": QrcodeIconRegular,
  "thin": QrcodeIconThin,
};

export const QrcodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QrcodeVariants[variant as keyof typeof QrcodeVariants]
      ?? QrcodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QrcodeIcon instead. */
export { QrcodeIcon as Qrcode };

const QrcodeReadVariants = {
  "default": QrcodeReadIconDefault,
  "light": QrcodeReadIconLight,
  "regular": QrcodeReadIconRegular,
  "thin": QrcodeReadIconThin,
};

export const QrcodeReadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QrcodeReadVariants[variant as keyof typeof QrcodeReadVariants]
      ?? QrcodeReadVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QrcodeReadIcon instead. */
export { QrcodeReadIcon as QrcodeRead };

const QuestionVariants = {
  "default": QuestionIconDefault,
  "light": QuestionIconLight,
  "regular": QuestionIconRegular,
  "thin": QuestionIconThin,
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

const QuestionSquareVariants = {
  "default": QuestionSquareIconDefault,
  "light": QuestionSquareIconLight,
  "regular": QuestionSquareIconRegular,
  "thin": QuestionSquareIconThin,
};

export const QuestionSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuestionSquareVariants[variant as keyof typeof QuestionSquareVariants]
      ?? QuestionSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuestionSquareIcon instead. */
export { QuestionSquareIcon as QuestionSquare };

const QuoteLeftVariants = {
  "default": QuoteLeftIconDefault,
  "light": QuoteLeftIconLight,
  "regular": QuoteLeftIconRegular,
  "thin": QuoteLeftIconThin,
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

const QuoteRightVariants = {
  "default": QuoteRightIconDefault,
  "light": QuoteRightIconLight,
  "regular": QuoteRightIconRegular,
  "thin": QuoteRightIconThin,
};

export const QuoteRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuoteRightVariants[variant as keyof typeof QuoteRightVariants]
      ?? QuoteRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuoteRightIcon instead. */
export { QuoteRightIcon as QuoteRight };

const QuotesVariants = {
  "default": QuotesIconDefault,
  "light": QuotesIconLight,
  "regular": QuotesIconRegular,
  "thin": QuotesIconThin,
};

export const QuotesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = QuotesVariants[variant as keyof typeof QuotesVariants]
      ?? QuotesVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use QuotesIcon instead. */
export { QuotesIcon as Quotes };
