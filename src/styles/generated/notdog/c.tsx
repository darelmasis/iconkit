import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  CalendarIconDuoSolid,
  CalendarIconSolid,
  CameraIconDuoSolid,
  CameraIconSolid,
  CartShoppingIconDuoSolid,
  CartShoppingIconSolid,
  ChainIconDuoSolid,
  ChainIconSolid,
  ChartPieIconDuoSolid,
  ChartPieIconSolid,
  CheckIconDuoSolid,
  CheckIconSolid,
  CircleIconDuoSolid,
  CircleIconSolid,
  CircleInfoIconDuoSolid,
  CircleInfoIconSolid,
  CircleQuestionIconDuoSolid,
  CircleQuestionIconSolid,
  CircleUserIconDuoSolid,
  CircleUserIconSolid,
  CityIconDuoSolid,
  CityIconSolid,
  ClipboardIconDuoSolid,
  ClipboardIconSolid,
  ClockIconDuoSolid,
  ClockIconSolid,
  CloneIconDuoSolid,
  CloneIconSolid,
  CloseIconDuoSolid,
  CloseIconSolid,
  CloudIconDuoSolid,
  CloudIconSolid,
  CodeIconDuoSolid,
  CodeIconSolid,
  CogIconDuoSolid,
  CogIconSolid,
  CommentIconDuoSolid,
  CommentIconSolid,
  CommentsIconDuoSolid,
  CommentsIconSolid,
  CompactDiscIconDuoSolid,
  CompactDiscIconSolid,
  CompassIconDuoSolid,
  CompassIconSolid,
  CompressIconDuoSolid,
  CompressIconSolid,
  CreditCardIconDuoSolid,
  CreditCardIconSolid,
  CrownIconDuoSolid,
  CrownIconSolid,
  CupStrawIconDuoSolid,
  CupStrawIconSolid,
  CutIconDuoSolid,
  CutIconSolid,
  CutleryIconDuoSolid,
  CutleryIconSolid,
} from "../../../icons/static/notdog/c.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const CalendarVariants = {
  "duo-solid": CalendarIconDuoSolid,
  "solid": CalendarIconSolid,
};

export const CalendarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarVariants[variant as keyof typeof CalendarVariants]
      ?? CalendarVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarIcon instead. */
export { CalendarIcon as Calendar };

const CameraVariants = {
  "duo-solid": CameraIconDuoSolid,
  "solid": CameraIconSolid,
};

export const CameraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraVariants[variant as keyof typeof CameraVariants]
      ?? CameraVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraIcon instead. */
export { CameraIcon as Camera };

const CartShoppingVariants = {
  "duo-solid": CartShoppingIconDuoSolid,
  "solid": CartShoppingIconSolid,
};

export const CartShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartShoppingVariants[variant as keyof typeof CartShoppingVariants]
      ?? CartShoppingVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartShoppingIcon instead. */
export { CartShoppingIcon as CartShopping };

const ChainVariants = {
  "duo-solid": ChainIconDuoSolid,
  "solid": ChainIconSolid,
};

export const ChainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainVariants[variant as keyof typeof ChainVariants]
      ?? ChainVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainIcon instead. */
export { ChainIcon as Chain };

const ChartPieVariants = {
  "duo-solid": ChartPieIconDuoSolid,
  "solid": ChartPieIconSolid,
};

export const ChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieVariants[variant as keyof typeof ChartPieVariants]
      ?? ChartPieVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieIcon instead. */
export { ChartPieIcon as ChartPie };

const CheckVariants = {
  "duo-solid": CheckIconDuoSolid,
  "solid": CheckIconSolid,
};

export const CheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckVariants[variant as keyof typeof CheckVariants]
      ?? CheckVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckIcon instead. */
export { CheckIcon as Check };

const CircleVariants = {
  "duo-solid": CircleIconDuoSolid,
  "solid": CircleIconSolid,
};

export const CircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleVariants[variant as keyof typeof CircleVariants]
      ?? CircleVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleIcon instead. */
export { CircleIcon as Circle };

const CircleInfoVariants = {
  "duo-solid": CircleInfoIconDuoSolid,
  "solid": CircleInfoIconSolid,
};

export const CircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleInfoVariants[variant as keyof typeof CircleInfoVariants]
      ?? CircleInfoVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleInfoIcon instead. */
export { CircleInfoIcon as CircleInfo };

const CircleQuestionVariants = {
  "duo-solid": CircleQuestionIconDuoSolid,
  "solid": CircleQuestionIconSolid,
};

export const CircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuestionVariants[variant as keyof typeof CircleQuestionVariants]
      ?? CircleQuestionVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuestionIcon instead. */
export { CircleQuestionIcon as CircleQuestion };

const CircleUserVariants = {
  "duo-solid": CircleUserIconDuoSolid,
  "solid": CircleUserIconSolid,
};

export const CircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserVariants[variant as keyof typeof CircleUserVariants]
      ?? CircleUserVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserIcon instead. */
export { CircleUserIcon as CircleUser };

const CityVariants = {
  "duo-solid": CityIconDuoSolid,
  "solid": CityIconSolid,
};

export const CityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CityVariants[variant as keyof typeof CityVariants]
      ?? CityVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CityIcon instead. */
export { CityIcon as City };

const ClipboardVariants = {
  "duo-solid": ClipboardIconDuoSolid,
  "solid": ClipboardIconSolid,
};

export const ClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardVariants[variant as keyof typeof ClipboardVariants]
      ?? ClipboardVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardIcon instead. */
export { ClipboardIcon as Clipboard };

const ClockVariants = {
  "duo-solid": ClockIconDuoSolid,
  "solid": ClockIconSolid,
};

export const ClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockVariants[variant as keyof typeof ClockVariants]
      ?? ClockVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockIcon instead. */
export { ClockIcon as Clock };

const CloneVariants = {
  "duo-solid": CloneIconDuoSolid,
  "solid": CloneIconSolid,
};

export const CloneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloneVariants[variant as keyof typeof CloneVariants]
      ?? CloneVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloneIcon instead. */
export { CloneIcon as Clone };

const CloseVariants = {
  "duo-solid": CloseIconDuoSolid,
  "solid": CloseIconSolid,
};

export const CloseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloseVariants[variant as keyof typeof CloseVariants]
      ?? CloseVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloseIcon instead. */
export { CloseIcon as Close };

const CloudVariants = {
  "duo-solid": CloudIconDuoSolid,
  "solid": CloudIconSolid,
};

export const CloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudVariants[variant as keyof typeof CloudVariants]
      ?? CloudVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudIcon instead. */
export { CloudIcon as Cloud };

const CodeVariants = {
  "duo-solid": CodeIconDuoSolid,
  "solid": CodeIconSolid,
};

export const CodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeVariants[variant as keyof typeof CodeVariants]
      ?? CodeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeIcon instead. */
export { CodeIcon as Code };

const CogVariants = {
  "duo-solid": CogIconDuoSolid,
  "solid": CogIconSolid,
};

export const CogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CogVariants[variant as keyof typeof CogVariants]
      ?? CogVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CogIcon instead. */
export { CogIcon as Cog };

const CommentVariants = {
  "duo-solid": CommentIconDuoSolid,
  "solid": CommentIconSolid,
};

export const CommentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentVariants[variant as keyof typeof CommentVariants]
      ?? CommentVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentIcon instead. */
export { CommentIcon as Comment };

const CommentsVariants = {
  "duo-solid": CommentsIconDuoSolid,
  "solid": CommentsIconSolid,
};

export const CommentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsVariants[variant as keyof typeof CommentsVariants]
      ?? CommentsVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsIcon instead. */
export { CommentsIcon as Comments };

const CompactDiscVariants = {
  "duo-solid": CompactDiscIconDuoSolid,
  "solid": CompactDiscIconSolid,
};

export const CompactDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompactDiscVariants[variant as keyof typeof CompactDiscVariants]
      ?? CompactDiscVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompactDiscIcon instead. */
export { CompactDiscIcon as CompactDisc };

const CompassVariants = {
  "duo-solid": CompassIconDuoSolid,
  "solid": CompassIconSolid,
};

export const CompassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompassVariants[variant as keyof typeof CompassVariants]
      ?? CompassVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompassIcon instead. */
export { CompassIcon as Compass };

const CompressVariants = {
  "duo-solid": CompressIconDuoSolid,
  "solid": CompressIconSolid,
};

export const CompressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressVariants[variant as keyof typeof CompressVariants]
      ?? CompressVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressIcon instead. */
export { CompressIcon as Compress };

const CreditCardVariants = {
  "duo-solid": CreditCardIconDuoSolid,
  "solid": CreditCardIconSolid,
};

export const CreditCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreditCardVariants[variant as keyof typeof CreditCardVariants]
      ?? CreditCardVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreditCardIcon instead. */
export { CreditCardIcon as CreditCard };

const CrownVariants = {
  "duo-solid": CrownIconDuoSolid,
  "solid": CrownIconSolid,
};

export const CrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrownVariants[variant as keyof typeof CrownVariants]
      ?? CrownVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrownIcon instead. */
export { CrownIcon as Crown };

const CupStrawVariants = {
  "duo-solid": CupStrawIconDuoSolid,
  "solid": CupStrawIconSolid,
};

export const CupStrawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CupStrawVariants[variant as keyof typeof CupStrawVariants]
      ?? CupStrawVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CupStrawIcon instead. */
export { CupStrawIcon as CupStraw };

const CutVariants = {
  "duo-solid": CutIconDuoSolid,
  "solid": CutIconSolid,
};

export const CutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutVariants[variant as keyof typeof CutVariants]
      ?? CutVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutIcon instead. */
export { CutIcon as Cut };

const CutleryVariants = {
  "duo-solid": CutleryIconDuoSolid,
  "solid": CutleryIconSolid,
};

export const CutleryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutleryVariants[variant as keyof typeof CutleryVariants]
      ?? CutleryVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutleryIcon instead. */
export { CutleryIcon as Cutlery };
