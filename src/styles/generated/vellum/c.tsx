import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  CactusIconSolid,
  CakeSliceIconSolid,
  CalendarIconSolid,
  CameraIconSolid,
  CartShoppingIconSolid,
  ChainIconSolid,
  ChartPieIconSolid,
  ChartSimpleIconSolid,
  CheckIconSolid,
  CherriesIconSolid,
  CircleIconSolid,
  CircleInfoIconSolid,
  CircleQuestionIconSolid,
  CircleUserIconSolid,
  ClipboardIconSolid,
  ClockIconSolid,
  CloneIconSolid,
  CloseIconSolid,
  CloudIconSolid,
  CloudArrowDownIconSolid,
  CloudArrowUpIconSolid,
  CodeIconSolid,
  CogIconSolid,
  CommentIconSolid,
  CommentQuestionIconSolid,
  CommentsIconSolid,
  CompactDiscIconSolid,
  CompassIconSolid,
  CompressIconSolid,
  CreditCardIconSolid,
  CrownIconSolid,
  CutIconSolid,
  CutleryIconSolid,
} from "../../../icons/static/vellum/c.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const CactusVariants = {
  "solid": CactusIconSolid,
};

export const CactusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CactusVariants[variant as keyof typeof CactusVariants]
      ?? CactusVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CactusIcon instead. */
export { CactusIcon as Cactus };

const CakeSliceVariants = {
  "solid": CakeSliceIconSolid,
};

export const CakeSliceIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CakeSliceVariants[variant as keyof typeof CakeSliceVariants]
      ?? CakeSliceVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CakeSliceIcon instead. */
export { CakeSliceIcon as CakeSlice };

const CalendarVariants = {
  "solid": CalendarIconSolid,
};

export const CalendarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarVariants[variant as keyof typeof CalendarVariants]
      ?? CalendarVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarIcon instead. */
export { CalendarIcon as Calendar };

const CameraVariants = {
  "solid": CameraIconSolid,
};

export const CameraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraVariants[variant as keyof typeof CameraVariants]
      ?? CameraVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraIcon instead. */
export { CameraIcon as Camera };

const CartShoppingVariants = {
  "solid": CartShoppingIconSolid,
};

export const CartShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartShoppingVariants[variant as keyof typeof CartShoppingVariants]
      ?? CartShoppingVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartShoppingIcon instead. */
export { CartShoppingIcon as CartShopping };

const ChainVariants = {
  "solid": ChainIconSolid,
};

export const ChainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainVariants[variant as keyof typeof ChainVariants]
      ?? ChainVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainIcon instead. */
export { ChainIcon as Chain };

const ChartPieVariants = {
  "solid": ChartPieIconSolid,
};

export const ChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieVariants[variant as keyof typeof ChartPieVariants]
      ?? ChartPieVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieIcon instead. */
export { ChartPieIcon as ChartPie };

const ChartSimpleVariants = {
  "solid": ChartSimpleIconSolid,
};

export const ChartSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartSimpleVariants[variant as keyof typeof ChartSimpleVariants]
      ?? ChartSimpleVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartSimpleIcon instead. */
export { ChartSimpleIcon as ChartSimple };

const CheckVariants = {
  "solid": CheckIconSolid,
};

export const CheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckVariants[variant as keyof typeof CheckVariants]
      ?? CheckVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckIcon instead. */
export { CheckIcon as Check };

const CherriesVariants = {
  "solid": CherriesIconSolid,
};

export const CherriesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CherriesVariants[variant as keyof typeof CherriesVariants]
      ?? CherriesVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CherriesIcon instead. */
export { CherriesIcon as Cherries };

const CircleVariants = {
  "solid": CircleIconSolid,
};

export const CircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleVariants[variant as keyof typeof CircleVariants]
      ?? CircleVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleIcon instead. */
export { CircleIcon as Circle };

const CircleInfoVariants = {
  "solid": CircleInfoIconSolid,
};

export const CircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleInfoVariants[variant as keyof typeof CircleInfoVariants]
      ?? CircleInfoVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleInfoIcon instead. */
export { CircleInfoIcon as CircleInfo };

const CircleQuestionVariants = {
  "solid": CircleQuestionIconSolid,
};

export const CircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuestionVariants[variant as keyof typeof CircleQuestionVariants]
      ?? CircleQuestionVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuestionIcon instead. */
export { CircleQuestionIcon as CircleQuestion };

const CircleUserVariants = {
  "solid": CircleUserIconSolid,
};

export const CircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserVariants[variant as keyof typeof CircleUserVariants]
      ?? CircleUserVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserIcon instead. */
export { CircleUserIcon as CircleUser };

const ClipboardVariants = {
  "solid": ClipboardIconSolid,
};

export const ClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardVariants[variant as keyof typeof ClipboardVariants]
      ?? ClipboardVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardIcon instead. */
export { ClipboardIcon as Clipboard };

const ClockVariants = {
  "solid": ClockIconSolid,
};

export const ClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockVariants[variant as keyof typeof ClockVariants]
      ?? ClockVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockIcon instead. */
export { ClockIcon as Clock };

const CloneVariants = {
  "solid": CloneIconSolid,
};

export const CloneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloneVariants[variant as keyof typeof CloneVariants]
      ?? CloneVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloneIcon instead. */
export { CloneIcon as Clone };

const CloseVariants = {
  "solid": CloseIconSolid,
};

export const CloseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloseVariants[variant as keyof typeof CloseVariants]
      ?? CloseVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloseIcon instead. */
export { CloseIcon as Close };

const CloudVariants = {
  "solid": CloudIconSolid,
};

export const CloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudVariants[variant as keyof typeof CloudVariants]
      ?? CloudVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudIcon instead. */
export { CloudIcon as Cloud };

const CloudArrowDownVariants = {
  "solid": CloudArrowDownIconSolid,
};

export const CloudArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudArrowDownVariants[variant as keyof typeof CloudArrowDownVariants]
      ?? CloudArrowDownVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudArrowDownIcon instead. */
export { CloudArrowDownIcon as CloudArrowDown };

const CloudArrowUpVariants = {
  "solid": CloudArrowUpIconSolid,
};

export const CloudArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudArrowUpVariants[variant as keyof typeof CloudArrowUpVariants]
      ?? CloudArrowUpVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudArrowUpIcon instead. */
export { CloudArrowUpIcon as CloudArrowUp };

const CodeVariants = {
  "solid": CodeIconSolid,
};

export const CodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeVariants[variant as keyof typeof CodeVariants]
      ?? CodeVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeIcon instead. */
export { CodeIcon as Code };

const CogVariants = {
  "solid": CogIconSolid,
};

export const CogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CogVariants[variant as keyof typeof CogVariants]
      ?? CogVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CogIcon instead. */
export { CogIcon as Cog };

const CommentVariants = {
  "solid": CommentIconSolid,
};

export const CommentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentVariants[variant as keyof typeof CommentVariants]
      ?? CommentVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentIcon instead. */
export { CommentIcon as Comment };

const CommentQuestionVariants = {
  "solid": CommentQuestionIconSolid,
};

export const CommentQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentQuestionVariants[variant as keyof typeof CommentQuestionVariants]
      ?? CommentQuestionVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentQuestionIcon instead. */
export { CommentQuestionIcon as CommentQuestion };

const CommentsVariants = {
  "solid": CommentsIconSolid,
};

export const CommentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsVariants[variant as keyof typeof CommentsVariants]
      ?? CommentsVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsIcon instead. */
export { CommentsIcon as Comments };

const CompactDiscVariants = {
  "solid": CompactDiscIconSolid,
};

export const CompactDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompactDiscVariants[variant as keyof typeof CompactDiscVariants]
      ?? CompactDiscVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompactDiscIcon instead. */
export { CompactDiscIcon as CompactDisc };

const CompassVariants = {
  "solid": CompassIconSolid,
};

export const CompassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompassVariants[variant as keyof typeof CompassVariants]
      ?? CompassVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompassIcon instead. */
export { CompassIcon as Compass };

const CompressVariants = {
  "solid": CompressIconSolid,
};

export const CompressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressVariants[variant as keyof typeof CompressVariants]
      ?? CompressVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressIcon instead. */
export { CompressIcon as Compress };

const CreditCardVariants = {
  "solid": CreditCardIconSolid,
};

export const CreditCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreditCardVariants[variant as keyof typeof CreditCardVariants]
      ?? CreditCardVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreditCardIcon instead. */
export { CreditCardIcon as CreditCard };

const CrownVariants = {
  "solid": CrownIconSolid,
};

export const CrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrownVariants[variant as keyof typeof CrownVariants]
      ?? CrownVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrownIcon instead. */
export { CrownIcon as Crown };

const CutVariants = {
  "solid": CutIconSolid,
};

export const CutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutVariants[variant as keyof typeof CutVariants]
      ?? CutVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutIcon instead. */
export { CutIcon as Cut };

const CutleryVariants = {
  "solid": CutleryIconSolid,
};

export const CutleryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutleryVariants[variant as keyof typeof CutleryVariants]
      ?? CutleryVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutleryIcon instead. */
export { CutleryIcon as Cutlery };
