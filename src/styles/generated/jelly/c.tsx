import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  CalendarIconDuoRegular,
  CalendarIconFillRegular,
  CalendarIconRegular,
  CameraIconDuoRegular,
  CameraIconFillRegular,
  CameraIconRegular,
  CameraSlashIconDuoRegular,
  CameraSlashIconFillRegular,
  CameraSlashIconRegular,
  CartShoppingIconDuoRegular,
  CartShoppingIconFillRegular,
  CartShoppingIconRegular,
  ChainIconDuoRegular,
  ChainIconFillRegular,
  ChainIconRegular,
  ChartPieIconDuoRegular,
  ChartPieIconFillRegular,
  ChartPieIconRegular,
  CheckIconDuoRegular,
  CheckIconFillRegular,
  CheckIconRegular,
  CheckCircleIconDuoRegular,
  CheckCircleIconFillRegular,
  CheckCircleIconRegular,
  CircleIconDuoRegular,
  CircleIconFillRegular,
  CircleIconRegular,
  CircleInfoIconDuoRegular,
  CircleInfoIconFillRegular,
  CircleInfoIconRegular,
  CirclePlusIconDuoRegular,
  CirclePlusIconFillRegular,
  CirclePlusIconRegular,
  CircleQuestionIconDuoRegular,
  CircleQuestionIconFillRegular,
  CircleQuestionIconRegular,
  CircleUserIconDuoRegular,
  CircleUserIconFillRegular,
  CircleUserIconRegular,
  CircleXmarkIconDuoRegular,
  CircleXmarkIconFillRegular,
  CircleXmarkIconRegular,
  CityIconDuoRegular,
  CityIconFillRegular,
  CityIconRegular,
  ClipboardIconDuoRegular,
  ClipboardIconFillRegular,
  ClipboardIconRegular,
  ClockIconDuoRegular,
  ClockIconFillRegular,
  ClockIconRegular,
  CloneIconDuoRegular,
  CloneIconFillRegular,
  CloneIconRegular,
  CloseIconDuoRegular,
  CloseIconFillRegular,
  CloseIconRegular,
  CloudIconDuoRegular,
  CloudIconFillRegular,
  CloudIconRegular,
  CodeIconDuoRegular,
  CodeIconFillRegular,
  CodeIconRegular,
  CogIconDuoRegular,
  CogIconFillRegular,
  CogIconRegular,
  CommandIconDuoRegular,
  CommandIconFillRegular,
  CommandIconRegular,
  CommentIconDuoRegular,
  CommentIconFillRegular,
  CommentIconRegular,
  CommentDotsIconDuoRegular,
  CommentDotsIconFillRegular,
  CommentDotsIconRegular,
  CommentsIconDuoRegular,
  CommentsIconFillRegular,
  CommentsIconRegular,
  CompactDiscIconDuoRegular,
  CompactDiscIconFillRegular,
  CompactDiscIconRegular,
  CompassIconDuoRegular,
  CompassIconFillRegular,
  CompassIconRegular,
  CompressIconDuoRegular,
  CompressIconFillRegular,
  CompressIconRegular,
  CreditCardIconDuoRegular,
  CreditCardIconFillRegular,
  CreditCardIconRegular,
  CrownIconDuoRegular,
  CrownIconFillRegular,
  CrownIconRegular,
  CutIconDuoRegular,
  CutIconFillRegular,
  CutIconRegular,
  CutleryIconDuoRegular,
  CutleryIconFillRegular,
  CutleryIconRegular,
} from "../../../icons/static/jelly/c.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const CalendarVariants = {
  "duo-regular": CalendarIconDuoRegular,
  "fill-regular": CalendarIconFillRegular,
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
  "fill-regular": CameraIconFillRegular,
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

const CameraSlashVariants = {
  "duo-regular": CameraSlashIconDuoRegular,
  "fill-regular": CameraSlashIconFillRegular,
  "regular": CameraSlashIconRegular,
};

export const CameraSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraSlashVariants[variant as keyof typeof CameraSlashVariants]
      ?? CameraSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraSlashIcon instead. */
export { CameraSlashIcon as CameraSlash };

const CartShoppingVariants = {
  "duo-regular": CartShoppingIconDuoRegular,
  "fill-regular": CartShoppingIconFillRegular,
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
  "fill-regular": ChainIconFillRegular,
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
  "fill-regular": ChartPieIconFillRegular,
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
  "fill-regular": CheckIconFillRegular,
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

const CheckCircleVariants = {
  "duo-regular": CheckCircleIconDuoRegular,
  "fill-regular": CheckCircleIconFillRegular,
  "regular": CheckCircleIconRegular,
};

export const CheckCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckCircleVariants[variant as keyof typeof CheckCircleVariants]
      ?? CheckCircleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckCircleIcon instead. */
export { CheckCircleIcon as CheckCircle };

const CircleVariants = {
  "duo-regular": CircleIconDuoRegular,
  "fill-regular": CircleIconFillRegular,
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
  "fill-regular": CircleInfoIconFillRegular,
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

const CirclePlusVariants = {
  "duo-regular": CirclePlusIconDuoRegular,
  "fill-regular": CirclePlusIconFillRegular,
  "regular": CirclePlusIconRegular,
};

export const CirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePlusVariants[variant as keyof typeof CirclePlusVariants]
      ?? CirclePlusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePlusIcon instead. */
export { CirclePlusIcon as CirclePlus };

const CircleQuestionVariants = {
  "duo-regular": CircleQuestionIconDuoRegular,
  "fill-regular": CircleQuestionIconFillRegular,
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
  "fill-regular": CircleUserIconFillRegular,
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

const CircleXmarkVariants = {
  "duo-regular": CircleXmarkIconDuoRegular,
  "fill-regular": CircleXmarkIconFillRegular,
  "regular": CircleXmarkIconRegular,
};

export const CircleXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleXmarkVariants[variant as keyof typeof CircleXmarkVariants]
      ?? CircleXmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleXmarkIcon instead. */
export { CircleXmarkIcon as CircleXmark };

const CityVariants = {
  "duo-regular": CityIconDuoRegular,
  "fill-regular": CityIconFillRegular,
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
  "fill-regular": ClipboardIconFillRegular,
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
  "fill-regular": ClockIconFillRegular,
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

const CloneVariants = {
  "duo-regular": CloneIconDuoRegular,
  "fill-regular": CloneIconFillRegular,
  "regular": CloneIconRegular,
};

export const CloneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloneVariants[variant as keyof typeof CloneVariants]
      ?? CloneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloneIcon instead. */
export { CloneIcon as Clone };

const CloseVariants = {
  "duo-regular": CloseIconDuoRegular,
  "fill-regular": CloseIconFillRegular,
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
  "fill-regular": CloudIconFillRegular,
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
  "fill-regular": CodeIconFillRegular,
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
  "fill-regular": CogIconFillRegular,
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

const CommandVariants = {
  "duo-regular": CommandIconDuoRegular,
  "fill-regular": CommandIconFillRegular,
  "regular": CommandIconRegular,
};

export const CommandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommandVariants[variant as keyof typeof CommandVariants]
      ?? CommandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommandIcon instead. */
export { CommandIcon as Command };

const CommentVariants = {
  "duo-regular": CommentIconDuoRegular,
  "fill-regular": CommentIconFillRegular,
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

const CommentDotsVariants = {
  "duo-regular": CommentDotsIconDuoRegular,
  "fill-regular": CommentDotsIconFillRegular,
  "regular": CommentDotsIconRegular,
};

export const CommentDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentDotsVariants[variant as keyof typeof CommentDotsVariants]
      ?? CommentDotsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentDotsIcon instead. */
export { CommentDotsIcon as CommentDots };

const CommentsVariants = {
  "duo-regular": CommentsIconDuoRegular,
  "fill-regular": CommentsIconFillRegular,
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
  "fill-regular": CompactDiscIconFillRegular,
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
  "fill-regular": CompassIconFillRegular,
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
  "fill-regular": CompressIconFillRegular,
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

const CreditCardVariants = {
  "duo-regular": CreditCardIconDuoRegular,
  "fill-regular": CreditCardIconFillRegular,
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
  "fill-regular": CrownIconFillRegular,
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
  "fill-regular": CutIconFillRegular,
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
  "fill-regular": CutleryIconFillRegular,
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
