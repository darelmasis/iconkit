import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  CalendarIconDuoRegular,
  CalendarIconPressDuoRegular,
  CalendarIconPressRegular,
  CalendarIconRegular,
  CameraIconDuoRegular,
  CameraIconPressDuoRegular,
  CameraIconPressRegular,
  CameraIconRegular,
  CartShoppingIconDuoRegular,
  CartShoppingIconPressDuoRegular,
  CartShoppingIconPressRegular,
  CartShoppingIconRegular,
  ChainIconDuoRegular,
  ChainIconPressDuoRegular,
  ChainIconPressRegular,
  ChainIconRegular,
  ChartPieIconDuoRegular,
  ChartPieIconPressDuoRegular,
  ChartPieIconPressRegular,
  ChartPieIconRegular,
  CheckIconDuoRegular,
  CheckIconPressDuoRegular,
  CheckIconPressRegular,
  CheckIconRegular,
  CircleIconDuoRegular,
  CircleIconPressDuoRegular,
  CircleIconPressRegular,
  CircleIconRegular,
  CircleInfoIconDuoRegular,
  CircleInfoIconPressDuoRegular,
  CircleInfoIconPressRegular,
  CircleInfoIconRegular,
  CircleQuestionIconDuoRegular,
  CircleQuestionIconPressDuoRegular,
  CircleQuestionIconPressRegular,
  CircleQuestionIconRegular,
  CircleUserIconDuoRegular,
  CircleUserIconPressDuoRegular,
  CircleUserIconPressRegular,
  CircleUserIconRegular,
  CityIconDuoRegular,
  CityIconPressDuoRegular,
  CityIconPressRegular,
  CityIconRegular,
  ClipboardIconDuoRegular,
  ClipboardIconPressDuoRegular,
  ClipboardIconPressRegular,
  ClipboardIconRegular,
  ClockIconDuoRegular,
  ClockIconPressDuoRegular,
  ClockIconPressRegular,
  ClockIconRegular,
  CloseIconDuoRegular,
  CloseIconPressDuoRegular,
  CloseIconPressRegular,
  CloseIconRegular,
  CloudIconDuoRegular,
  CloudIconPressDuoRegular,
  CloudIconPressRegular,
  CloudIconRegular,
  CodeIconDuoRegular,
  CodeIconPressDuoRegular,
  CodeIconPressRegular,
  CodeIconRegular,
  CogIconDuoRegular,
  CogIconPressDuoRegular,
  CogIconPressRegular,
  CogIconRegular,
  CommentIconDuoRegular,
  CommentIconPressDuoRegular,
  CommentIconPressRegular,
  CommentIconRegular,
  CommentsIconDuoRegular,
  CommentsIconPressDuoRegular,
  CommentsIconPressRegular,
  CommentsIconRegular,
  CompactDiscIconDuoRegular,
  CompactDiscIconPressDuoRegular,
  CompactDiscIconPressRegular,
  CompactDiscIconRegular,
  CompassIconDuoRegular,
  CompassIconPressDuoRegular,
  CompassIconPressRegular,
  CompassIconRegular,
  CompressIconDuoRegular,
  CompressIconPressDuoRegular,
  CompressIconPressRegular,
  CompressIconRegular,
  CopyIconDuoRegular,
  CopyIconPressDuoRegular,
  CopyIconPressRegular,
  CopyIconRegular,
  CreditCardIconDuoRegular,
  CreditCardIconPressDuoRegular,
  CreditCardIconPressRegular,
  CreditCardIconRegular,
  CrownIconDuoRegular,
  CrownIconPressDuoRegular,
  CrownIconPressRegular,
  CrownIconRegular,
  CutIconDuoRegular,
  CutIconPressDuoRegular,
  CutIconPressRegular,
  CutIconRegular,
  CutleryIconDuoRegular,
  CutleryIconPressDuoRegular,
  CutleryIconPressRegular,
  CutleryIconRegular,
} from "../../../icons/static/slab/c.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const CalendarVariants = {
  "duo-regular": CalendarIconDuoRegular,
  "press-duo-regular": CalendarIconPressDuoRegular,
  "press-regular": CalendarIconPressRegular,
  "regular": CalendarIconRegular,
};

export const CalendarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarVariants[variant as keyof typeof CalendarVariants]
      ?? CalendarVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarIcon instead. */
export { CalendarIcon as Calendar };

const CameraVariants = {
  "duo-regular": CameraIconDuoRegular,
  "press-duo-regular": CameraIconPressDuoRegular,
  "press-regular": CameraIconPressRegular,
  "regular": CameraIconRegular,
};

export const CameraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraVariants[variant as keyof typeof CameraVariants]
      ?? CameraVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraIcon instead. */
export { CameraIcon as Camera };

const CartShoppingVariants = {
  "duo-regular": CartShoppingIconDuoRegular,
  "press-duo-regular": CartShoppingIconPressDuoRegular,
  "press-regular": CartShoppingIconPressRegular,
  "regular": CartShoppingIconRegular,
};

export const CartShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartShoppingVariants[variant as keyof typeof CartShoppingVariants]
      ?? CartShoppingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartShoppingIcon instead. */
export { CartShoppingIcon as CartShopping };

const ChainVariants = {
  "duo-regular": ChainIconDuoRegular,
  "press-duo-regular": ChainIconPressDuoRegular,
  "press-regular": ChainIconPressRegular,
  "regular": ChainIconRegular,
};

export const ChainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainVariants[variant as keyof typeof ChainVariants]
      ?? ChainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainIcon instead. */
export { ChainIcon as Chain };

const ChartPieVariants = {
  "duo-regular": ChartPieIconDuoRegular,
  "press-duo-regular": ChartPieIconPressDuoRegular,
  "press-regular": ChartPieIconPressRegular,
  "regular": ChartPieIconRegular,
};

export const ChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieVariants[variant as keyof typeof ChartPieVariants]
      ?? ChartPieVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieIcon instead. */
export { ChartPieIcon as ChartPie };

const CheckVariants = {
  "duo-regular": CheckIconDuoRegular,
  "press-duo-regular": CheckIconPressDuoRegular,
  "press-regular": CheckIconPressRegular,
  "regular": CheckIconRegular,
};

export const CheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckVariants[variant as keyof typeof CheckVariants]
      ?? CheckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckIcon instead. */
export { CheckIcon as Check };

const CircleVariants = {
  "duo-regular": CircleIconDuoRegular,
  "press-duo-regular": CircleIconPressDuoRegular,
  "press-regular": CircleIconPressRegular,
  "regular": CircleIconRegular,
};

export const CircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleVariants[variant as keyof typeof CircleVariants]
      ?? CircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleIcon instead. */
export { CircleIcon as Circle };

const CircleInfoVariants = {
  "duo-regular": CircleInfoIconDuoRegular,
  "press-duo-regular": CircleInfoIconPressDuoRegular,
  "press-regular": CircleInfoIconPressRegular,
  "regular": CircleInfoIconRegular,
};

export const CircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleInfoVariants[variant as keyof typeof CircleInfoVariants]
      ?? CircleInfoVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleInfoIcon instead. */
export { CircleInfoIcon as CircleInfo };

const CircleQuestionVariants = {
  "duo-regular": CircleQuestionIconDuoRegular,
  "press-duo-regular": CircleQuestionIconPressDuoRegular,
  "press-regular": CircleQuestionIconPressRegular,
  "regular": CircleQuestionIconRegular,
};

export const CircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuestionVariants[variant as keyof typeof CircleQuestionVariants]
      ?? CircleQuestionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuestionIcon instead. */
export { CircleQuestionIcon as CircleQuestion };

const CircleUserVariants = {
  "duo-regular": CircleUserIconDuoRegular,
  "press-duo-regular": CircleUserIconPressDuoRegular,
  "press-regular": CircleUserIconPressRegular,
  "regular": CircleUserIconRegular,
};

export const CircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserVariants[variant as keyof typeof CircleUserVariants]
      ?? CircleUserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserIcon instead. */
export { CircleUserIcon as CircleUser };

const CityVariants = {
  "duo-regular": CityIconDuoRegular,
  "press-duo-regular": CityIconPressDuoRegular,
  "press-regular": CityIconPressRegular,
  "regular": CityIconRegular,
};

export const CityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CityVariants[variant as keyof typeof CityVariants]
      ?? CityVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CityIcon instead. */
export { CityIcon as City };

const ClipboardVariants = {
  "duo-regular": ClipboardIconDuoRegular,
  "press-duo-regular": ClipboardIconPressDuoRegular,
  "press-regular": ClipboardIconPressRegular,
  "regular": ClipboardIconRegular,
};

export const ClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardVariants[variant as keyof typeof ClipboardVariants]
      ?? ClipboardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardIcon instead. */
export { ClipboardIcon as Clipboard };

const ClockVariants = {
  "duo-regular": ClockIconDuoRegular,
  "press-duo-regular": ClockIconPressDuoRegular,
  "press-regular": ClockIconPressRegular,
  "regular": ClockIconRegular,
};

export const ClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockVariants[variant as keyof typeof ClockVariants]
      ?? ClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockIcon instead. */
export { ClockIcon as Clock };

const CloseVariants = {
  "duo-regular": CloseIconDuoRegular,
  "press-duo-regular": CloseIconPressDuoRegular,
  "press-regular": CloseIconPressRegular,
  "regular": CloseIconRegular,
};

export const CloseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloseVariants[variant as keyof typeof CloseVariants]
      ?? CloseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloseIcon instead. */
export { CloseIcon as Close };

const CloudVariants = {
  "duo-regular": CloudIconDuoRegular,
  "press-duo-regular": CloudIconPressDuoRegular,
  "press-regular": CloudIconPressRegular,
  "regular": CloudIconRegular,
};

export const CloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudVariants[variant as keyof typeof CloudVariants]
      ?? CloudVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudIcon instead. */
export { CloudIcon as Cloud };

const CodeVariants = {
  "duo-regular": CodeIconDuoRegular,
  "press-duo-regular": CodeIconPressDuoRegular,
  "press-regular": CodeIconPressRegular,
  "regular": CodeIconRegular,
};

export const CodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeVariants[variant as keyof typeof CodeVariants]
      ?? CodeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeIcon instead. */
export { CodeIcon as Code };

const CogVariants = {
  "duo-regular": CogIconDuoRegular,
  "press-duo-regular": CogIconPressDuoRegular,
  "press-regular": CogIconPressRegular,
  "regular": CogIconRegular,
};

export const CogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CogVariants[variant as keyof typeof CogVariants]
      ?? CogVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CogIcon instead. */
export { CogIcon as Cog };

const CommentVariants = {
  "duo-regular": CommentIconDuoRegular,
  "press-duo-regular": CommentIconPressDuoRegular,
  "press-regular": CommentIconPressRegular,
  "regular": CommentIconRegular,
};

export const CommentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentVariants[variant as keyof typeof CommentVariants]
      ?? CommentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentIcon instead. */
export { CommentIcon as Comment };

const CommentsVariants = {
  "duo-regular": CommentsIconDuoRegular,
  "press-duo-regular": CommentsIconPressDuoRegular,
  "press-regular": CommentsIconPressRegular,
  "regular": CommentsIconRegular,
};

export const CommentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsVariants[variant as keyof typeof CommentsVariants]
      ?? CommentsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsIcon instead. */
export { CommentsIcon as Comments };

const CompactDiscVariants = {
  "duo-regular": CompactDiscIconDuoRegular,
  "press-duo-regular": CompactDiscIconPressDuoRegular,
  "press-regular": CompactDiscIconPressRegular,
  "regular": CompactDiscIconRegular,
};

export const CompactDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompactDiscVariants[variant as keyof typeof CompactDiscVariants]
      ?? CompactDiscVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompactDiscIcon instead. */
export { CompactDiscIcon as CompactDisc };

const CompassVariants = {
  "duo-regular": CompassIconDuoRegular,
  "press-duo-regular": CompassIconPressDuoRegular,
  "press-regular": CompassIconPressRegular,
  "regular": CompassIconRegular,
};

export const CompassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompassVariants[variant as keyof typeof CompassVariants]
      ?? CompassVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompassIcon instead. */
export { CompassIcon as Compass };

const CompressVariants = {
  "duo-regular": CompressIconDuoRegular,
  "press-duo-regular": CompressIconPressDuoRegular,
  "press-regular": CompressIconPressRegular,
  "regular": CompressIconRegular,
};

export const CompressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressVariants[variant as keyof typeof CompressVariants]
      ?? CompressVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressIcon instead. */
export { CompressIcon as Compress };

const CopyVariants = {
  "duo-regular": CopyIconDuoRegular,
  "press-duo-regular": CopyIconPressDuoRegular,
  "press-regular": CopyIconPressRegular,
  "regular": CopyIconRegular,
};

export const CopyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CopyVariants[variant as keyof typeof CopyVariants]
      ?? CopyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CopyIcon instead. */
export { CopyIcon as Copy };

const CreditCardVariants = {
  "duo-regular": CreditCardIconDuoRegular,
  "press-duo-regular": CreditCardIconPressDuoRegular,
  "press-regular": CreditCardIconPressRegular,
  "regular": CreditCardIconRegular,
};

export const CreditCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreditCardVariants[variant as keyof typeof CreditCardVariants]
      ?? CreditCardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreditCardIcon instead. */
export { CreditCardIcon as CreditCard };

const CrownVariants = {
  "duo-regular": CrownIconDuoRegular,
  "press-duo-regular": CrownIconPressDuoRegular,
  "press-regular": CrownIconPressRegular,
  "regular": CrownIconRegular,
};

export const CrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrownVariants[variant as keyof typeof CrownVariants]
      ?? CrownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrownIcon instead. */
export { CrownIcon as Crown };

const CutVariants = {
  "duo-regular": CutIconDuoRegular,
  "press-duo-regular": CutIconPressDuoRegular,
  "press-regular": CutIconPressRegular,
  "regular": CutIconRegular,
};

export const CutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutVariants[variant as keyof typeof CutVariants]
      ?? CutVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutIcon instead. */
export { CutIcon as Cut };

const CutleryVariants = {
  "duo-regular": CutleryIconDuoRegular,
  "press-duo-regular": CutleryIconPressDuoRegular,
  "press-regular": CutleryIconPressRegular,
  "regular": CutleryIconRegular,
};

export const CutleryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutleryVariants[variant as keyof typeof CutleryVariants]
      ?? CutleryVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutleryIcon instead. */
export { CutleryIcon as Cutlery };
