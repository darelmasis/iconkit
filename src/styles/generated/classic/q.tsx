import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  QIconLight,
  QIconRegular,
  QIconSolid,
  QIconThin,
  QrcodeIconLight,
  QrcodeIconRegular,
  QrcodeIconSolid,
  QrcodeIconThin,
  QrcodeReadIconLight,
  QrcodeReadIconRegular,
  QrcodeReadIconSolid,
  QrcodeReadIconThin,
  QuestionIconLight,
  QuestionIconRegular,
  QuestionIconSolid,
  QuestionIconThin,
  QuestionSquareIconLight,
  QuestionSquareIconRegular,
  QuestionSquareIconSolid,
  QuestionSquareIconThin,
  QuoteLeftIconLight,
  QuoteLeftIconRegular,
  QuoteLeftIconSolid,
  QuoteLeftIconThin,
  QuoteRightIconLight,
  QuoteRightIconRegular,
  QuoteRightIconSolid,
  QuoteRightIconThin,
  QuotesIconLight,
  QuotesIconRegular,
  QuotesIconSolid,
  QuotesIconThin,
} from "../../../icons/static/classic/q.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const QVariants = {
  "light": QIconLight,
  "regular": QIconRegular,
  "solid": QIconSolid,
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
  "light": QrcodeIconLight,
  "regular": QrcodeIconRegular,
  "solid": QrcodeIconSolid,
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
  "light": QrcodeReadIconLight,
  "regular": QrcodeReadIconRegular,
  "solid": QrcodeReadIconSolid,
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
  "light": QuestionIconLight,
  "regular": QuestionIconRegular,
  "solid": QuestionIconSolid,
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
  "light": QuestionSquareIconLight,
  "regular": QuestionSquareIconRegular,
  "solid": QuestionSquareIconSolid,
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
  "light": QuoteLeftIconLight,
  "regular": QuoteLeftIconRegular,
  "solid": QuoteLeftIconSolid,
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
  "light": QuoteRightIconLight,
  "regular": QuoteRightIconRegular,
  "solid": QuoteRightIconSolid,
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
  "light": QuotesIconLight,
  "regular": QuotesIconRegular,
  "solid": QuotesIconSolid,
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
