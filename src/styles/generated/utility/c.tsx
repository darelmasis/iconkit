import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  CalendarIconDuoSemibold,
  CalendarIconFillSemibold,
  CalendarIconSemibold,
  CalendarCheckIconDuoSemibold,
  CalendarCheckIconFillSemibold,
  CalendarCheckIconSemibold,
  CalendarPlusIconDuoSemibold,
  CalendarPlusIconFillSemibold,
  CalendarPlusIconSemibold,
  CameraIconDuoSemibold,
  CameraIconFillSemibold,
  CameraIconSemibold,
  CameraSlashIconDuoSemibold,
  CameraSlashIconFillSemibold,
  CameraSlashIconSemibold,
  CartShoppingIconDuoSemibold,
  CartShoppingIconFillSemibold,
  CartShoppingIconSemibold,
  ChainIconDuoSemibold,
  ChainIconFillSemibold,
  ChainIconSemibold,
  ChartPieIconDuoSemibold,
  ChartPieIconFillSemibold,
  ChartPieIconSemibold,
  ChartSimpleIconDuoSemibold,
  ChartSimpleIconFillSemibold,
  ChartSimpleIconSemibold,
  CheckIconDuoSemibold,
  CheckIconFillSemibold,
  CheckIconSemibold,
  CheckCircleIconDuoSemibold,
  CheckCircleIconFillSemibold,
  CheckCircleIconSemibold,
  CircleIconDuoSemibold,
  CircleIconFillSemibold,
  CircleIconSemibold,
  CircleDollarIconDuoSemibold,
  CircleDollarIconFillSemibold,
  CircleDollarIconSemibold,
  CircleExclamationIconDuoSemibold,
  CircleExclamationIconFillSemibold,
  CircleExclamationIconSemibold,
  CircleInfoIconDuoSemibold,
  CircleInfoIconFillSemibold,
  CircleInfoIconSemibold,
  CirclePlusIconDuoSemibold,
  CirclePlusIconFillSemibold,
  CirclePlusIconSemibold,
  CircleQuestionIconDuoSemibold,
  CircleQuestionIconFillSemibold,
  CircleQuestionIconSemibold,
  CircleUserIconDuoSemibold,
  CircleUserIconFillSemibold,
  CircleUserIconSemibold,
  ClipboardIconDuoSemibold,
  ClipboardIconFillSemibold,
  ClipboardIconSemibold,
  ClipboardCheckIconDuoSemibold,
  ClipboardCheckIconFillSemibold,
  ClipboardCheckIconSemibold,
  ClockIconDuoSemibold,
  ClockIconFillSemibold,
  ClockIconSemibold,
  CloseIconDuoSemibold,
  CloseIconFillSemibold,
  CloseIconSemibold,
  ClosedCaptioningIconDuoSemibold,
  ClosedCaptioningIconFillSemibold,
  ClosedCaptioningIconSemibold,
  CloudIconDuoSemibold,
  CloudIconFillSemibold,
  CloudIconSemibold,
  CloudArrowDownIconDuoSemibold,
  CloudArrowDownIconFillSemibold,
  CloudArrowDownIconSemibold,
  CloudArrowUpIconDuoSemibold,
  CloudArrowUpIconFillSemibold,
  CloudArrowUpIconSemibold,
  CloudBoltIconDuoSemibold,
  CloudBoltIconFillSemibold,
  CloudBoltIconSemibold,
  CloudDrizzleIconDuoSemibold,
  CloudDrizzleIconFillSemibold,
  CloudDrizzleIconSemibold,
  CloudMoonIconDuoSemibold,
  CloudMoonIconFillSemibold,
  CloudMoonIconSemibold,
  CloudShowersIconDuoSemibold,
  CloudShowersIconFillSemibold,
  CloudShowersIconSemibold,
  CloudSlashIconDuoSemibold,
  CloudSlashIconFillSemibold,
  CloudSlashIconSemibold,
  CloudSnowIconDuoSemibold,
  CloudSnowIconFillSemibold,
  CloudSnowIconSemibold,
  CloudSunIconDuoSemibold,
  CloudSunIconFillSemibold,
  CloudSunIconSemibold,
  CodeIconDuoSemibold,
  CodeIconFillSemibold,
  CodeIconSemibold,
  CoffeeIconDuoSemibold,
  CoffeeIconFillSemibold,
  CoffeeIconSemibold,
  CogIconDuoSemibold,
  CogIconFillSemibold,
  CogIconSemibold,
  CommandIconDuoSemibold,
  CommandIconFillSemibold,
  CommandIconSemibold,
  CommentIconDuoSemibold,
  CommentIconFillSemibold,
  CommentIconSemibold,
  CommentSlashIconDuoSemibold,
  CommentSlashIconFillSemibold,
  CommentSlashIconSemibold,
  CommentsIconDuoSemibold,
  CommentsIconFillSemibold,
  CommentsIconSemibold,
  CompactDiscIconDuoSemibold,
  CompactDiscIconFillSemibold,
  CompactDiscIconSemibold,
  CompassIconDuoSemibold,
  CompassIconFillSemibold,
  CompassIconSemibold,
  CompressIconDuoSemibold,
  CompressIconFillSemibold,
  CompressIconSemibold,
  ComputerClassicIconDuoSemibold,
  ComputerClassicIconFillSemibold,
  ComputerClassicIconSemibold,
  CopyIconDuoSemibold,
  CopyIconFillSemibold,
  CopyIconSemibold,
  CreditCardIconDuoSemibold,
  CreditCardIconFillSemibold,
  CreditCardIconSemibold,
  CrownIconDuoSemibold,
  CrownIconFillSemibold,
  CrownIconSemibold,
  CutIconDuoSemibold,
  CutIconFillSemibold,
  CutIconSemibold,
  CutleryIconDuoSemibold,
  CutleryIconFillSemibold,
  CutleryIconSemibold,
} from "../../../icons/static/utility/c.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const CalendarVariants = {
  "duo-semibold": CalendarIconDuoSemibold,
  "fill-semibold": CalendarIconFillSemibold,
  "semibold": CalendarIconSemibold,
};

export const CalendarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarVariants[variant as keyof typeof CalendarVariants]
      ?? CalendarVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarIcon instead. */
export { CalendarIcon as Calendar };

const CalendarCheckVariants = {
  "duo-semibold": CalendarCheckIconDuoSemibold,
  "fill-semibold": CalendarCheckIconFillSemibold,
  "semibold": CalendarCheckIconSemibold,
};

export const CalendarCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarCheckVariants[variant as keyof typeof CalendarCheckVariants]
      ?? CalendarCheckVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarCheckIcon instead. */
export { CalendarCheckIcon as CalendarCheck };

const CalendarPlusVariants = {
  "duo-semibold": CalendarPlusIconDuoSemibold,
  "fill-semibold": CalendarPlusIconFillSemibold,
  "semibold": CalendarPlusIconSemibold,
};

export const CalendarPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarPlusVariants[variant as keyof typeof CalendarPlusVariants]
      ?? CalendarPlusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarPlusIcon instead. */
export { CalendarPlusIcon as CalendarPlus };

const CameraVariants = {
  "duo-semibold": CameraIconDuoSemibold,
  "fill-semibold": CameraIconFillSemibold,
  "semibold": CameraIconSemibold,
};

export const CameraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraVariants[variant as keyof typeof CameraVariants]
      ?? CameraVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraIcon instead. */
export { CameraIcon as Camera };

const CameraSlashVariants = {
  "duo-semibold": CameraSlashIconDuoSemibold,
  "fill-semibold": CameraSlashIconFillSemibold,
  "semibold": CameraSlashIconSemibold,
};

export const CameraSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraSlashVariants[variant as keyof typeof CameraSlashVariants]
      ?? CameraSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraSlashIcon instead. */
export { CameraSlashIcon as CameraSlash };

const CartShoppingVariants = {
  "duo-semibold": CartShoppingIconDuoSemibold,
  "fill-semibold": CartShoppingIconFillSemibold,
  "semibold": CartShoppingIconSemibold,
};

export const CartShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartShoppingVariants[variant as keyof typeof CartShoppingVariants]
      ?? CartShoppingVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartShoppingIcon instead. */
export { CartShoppingIcon as CartShopping };

const ChainVariants = {
  "duo-semibold": ChainIconDuoSemibold,
  "fill-semibold": ChainIconFillSemibold,
  "semibold": ChainIconSemibold,
};

export const ChainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainVariants[variant as keyof typeof ChainVariants]
      ?? ChainVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainIcon instead. */
export { ChainIcon as Chain };

const ChartPieVariants = {
  "duo-semibold": ChartPieIconDuoSemibold,
  "fill-semibold": ChartPieIconFillSemibold,
  "semibold": ChartPieIconSemibold,
};

export const ChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieVariants[variant as keyof typeof ChartPieVariants]
      ?? ChartPieVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieIcon instead. */
export { ChartPieIcon as ChartPie };

const ChartSimpleVariants = {
  "duo-semibold": ChartSimpleIconDuoSemibold,
  "fill-semibold": ChartSimpleIconFillSemibold,
  "semibold": ChartSimpleIconSemibold,
};

export const ChartSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartSimpleVariants[variant as keyof typeof ChartSimpleVariants]
      ?? ChartSimpleVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartSimpleIcon instead. */
export { ChartSimpleIcon as ChartSimple };

const CheckVariants = {
  "duo-semibold": CheckIconDuoSemibold,
  "fill-semibold": CheckIconFillSemibold,
  "semibold": CheckIconSemibold,
};

export const CheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckVariants[variant as keyof typeof CheckVariants]
      ?? CheckVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckIcon instead. */
export { CheckIcon as Check };

const CheckCircleVariants = {
  "duo-semibold": CheckCircleIconDuoSemibold,
  "fill-semibold": CheckCircleIconFillSemibold,
  "semibold": CheckCircleIconSemibold,
};

export const CheckCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckCircleVariants[variant as keyof typeof CheckCircleVariants]
      ?? CheckCircleVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckCircleIcon instead. */
export { CheckCircleIcon as CheckCircle };

const CircleVariants = {
  "duo-semibold": CircleIconDuoSemibold,
  "fill-semibold": CircleIconFillSemibold,
  "semibold": CircleIconSemibold,
};

export const CircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleVariants[variant as keyof typeof CircleVariants]
      ?? CircleVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleIcon instead. */
export { CircleIcon as Circle };

const CircleDollarVariants = {
  "duo-semibold": CircleDollarIconDuoSemibold,
  "fill-semibold": CircleDollarIconFillSemibold,
  "semibold": CircleDollarIconSemibold,
};

export const CircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDollarVariants[variant as keyof typeof CircleDollarVariants]
      ?? CircleDollarVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDollarIcon instead. */
export { CircleDollarIcon as CircleDollar };

const CircleExclamationVariants = {
  "duo-semibold": CircleExclamationIconDuoSemibold,
  "fill-semibold": CircleExclamationIconFillSemibold,
  "semibold": CircleExclamationIconSemibold,
};

export const CircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleExclamationVariants[variant as keyof typeof CircleExclamationVariants]
      ?? CircleExclamationVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleExclamationIcon instead. */
export { CircleExclamationIcon as CircleExclamation };

const CircleInfoVariants = {
  "duo-semibold": CircleInfoIconDuoSemibold,
  "fill-semibold": CircleInfoIconFillSemibold,
  "semibold": CircleInfoIconSemibold,
};

export const CircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleInfoVariants[variant as keyof typeof CircleInfoVariants]
      ?? CircleInfoVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleInfoIcon instead. */
export { CircleInfoIcon as CircleInfo };

const CirclePlusVariants = {
  "duo-semibold": CirclePlusIconDuoSemibold,
  "fill-semibold": CirclePlusIconFillSemibold,
  "semibold": CirclePlusIconSemibold,
};

export const CirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePlusVariants[variant as keyof typeof CirclePlusVariants]
      ?? CirclePlusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePlusIcon instead. */
export { CirclePlusIcon as CirclePlus };

const CircleQuestionVariants = {
  "duo-semibold": CircleQuestionIconDuoSemibold,
  "fill-semibold": CircleQuestionIconFillSemibold,
  "semibold": CircleQuestionIconSemibold,
};

export const CircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuestionVariants[variant as keyof typeof CircleQuestionVariants]
      ?? CircleQuestionVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuestionIcon instead. */
export { CircleQuestionIcon as CircleQuestion };

const CircleUserVariants = {
  "duo-semibold": CircleUserIconDuoSemibold,
  "fill-semibold": CircleUserIconFillSemibold,
  "semibold": CircleUserIconSemibold,
};

export const CircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserVariants[variant as keyof typeof CircleUserVariants]
      ?? CircleUserVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserIcon instead. */
export { CircleUserIcon as CircleUser };

const ClipboardVariants = {
  "duo-semibold": ClipboardIconDuoSemibold,
  "fill-semibold": ClipboardIconFillSemibold,
  "semibold": ClipboardIconSemibold,
};

export const ClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardVariants[variant as keyof typeof ClipboardVariants]
      ?? ClipboardVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardIcon instead. */
export { ClipboardIcon as Clipboard };

const ClipboardCheckVariants = {
  "duo-semibold": ClipboardCheckIconDuoSemibold,
  "fill-semibold": ClipboardCheckIconFillSemibold,
  "semibold": ClipboardCheckIconSemibold,
};

export const ClipboardCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardCheckVariants[variant as keyof typeof ClipboardCheckVariants]
      ?? ClipboardCheckVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardCheckIcon instead. */
export { ClipboardCheckIcon as ClipboardCheck };

const ClockVariants = {
  "duo-semibold": ClockIconDuoSemibold,
  "fill-semibold": ClockIconFillSemibold,
  "semibold": ClockIconSemibold,
};

export const ClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockVariants[variant as keyof typeof ClockVariants]
      ?? ClockVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockIcon instead. */
export { ClockIcon as Clock };

const CloseVariants = {
  "duo-semibold": CloseIconDuoSemibold,
  "fill-semibold": CloseIconFillSemibold,
  "semibold": CloseIconSemibold,
};

export const CloseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloseVariants[variant as keyof typeof CloseVariants]
      ?? CloseVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloseIcon instead. */
export { CloseIcon as Close };

const ClosedCaptioningVariants = {
  "duo-semibold": ClosedCaptioningIconDuoSemibold,
  "fill-semibold": ClosedCaptioningIconFillSemibold,
  "semibold": ClosedCaptioningIconSemibold,
};

export const ClosedCaptioningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClosedCaptioningVariants[variant as keyof typeof ClosedCaptioningVariants]
      ?? ClosedCaptioningVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClosedCaptioningIcon instead. */
export { ClosedCaptioningIcon as ClosedCaptioning };

const CloudVariants = {
  "duo-semibold": CloudIconDuoSemibold,
  "fill-semibold": CloudIconFillSemibold,
  "semibold": CloudIconSemibold,
};

export const CloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudVariants[variant as keyof typeof CloudVariants]
      ?? CloudVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudIcon instead. */
export { CloudIcon as Cloud };

const CloudArrowDownVariants = {
  "duo-semibold": CloudArrowDownIconDuoSemibold,
  "fill-semibold": CloudArrowDownIconFillSemibold,
  "semibold": CloudArrowDownIconSemibold,
};

export const CloudArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudArrowDownVariants[variant as keyof typeof CloudArrowDownVariants]
      ?? CloudArrowDownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudArrowDownIcon instead. */
export { CloudArrowDownIcon as CloudArrowDown };

const CloudArrowUpVariants = {
  "duo-semibold": CloudArrowUpIconDuoSemibold,
  "fill-semibold": CloudArrowUpIconFillSemibold,
  "semibold": CloudArrowUpIconSemibold,
};

export const CloudArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudArrowUpVariants[variant as keyof typeof CloudArrowUpVariants]
      ?? CloudArrowUpVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudArrowUpIcon instead. */
export { CloudArrowUpIcon as CloudArrowUp };

const CloudBoltVariants = {
  "duo-semibold": CloudBoltIconDuoSemibold,
  "fill-semibold": CloudBoltIconFillSemibold,
  "semibold": CloudBoltIconSemibold,
};

export const CloudBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudBoltVariants[variant as keyof typeof CloudBoltVariants]
      ?? CloudBoltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudBoltIcon instead. */
export { CloudBoltIcon as CloudBolt };

const CloudDrizzleVariants = {
  "duo-semibold": CloudDrizzleIconDuoSemibold,
  "fill-semibold": CloudDrizzleIconFillSemibold,
  "semibold": CloudDrizzleIconSemibold,
};

export const CloudDrizzleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudDrizzleVariants[variant as keyof typeof CloudDrizzleVariants]
      ?? CloudDrizzleVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudDrizzleIcon instead. */
export { CloudDrizzleIcon as CloudDrizzle };

const CloudMoonVariants = {
  "duo-semibold": CloudMoonIconDuoSemibold,
  "fill-semibold": CloudMoonIconFillSemibold,
  "semibold": CloudMoonIconSemibold,
};

export const CloudMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudMoonVariants[variant as keyof typeof CloudMoonVariants]
      ?? CloudMoonVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudMoonIcon instead. */
export { CloudMoonIcon as CloudMoon };

const CloudShowersVariants = {
  "duo-semibold": CloudShowersIconDuoSemibold,
  "fill-semibold": CloudShowersIconFillSemibold,
  "semibold": CloudShowersIconSemibold,
};

export const CloudShowersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudShowersVariants[variant as keyof typeof CloudShowersVariants]
      ?? CloudShowersVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudShowersIcon instead. */
export { CloudShowersIcon as CloudShowers };

const CloudSlashVariants = {
  "duo-semibold": CloudSlashIconDuoSemibold,
  "fill-semibold": CloudSlashIconFillSemibold,
  "semibold": CloudSlashIconSemibold,
};

export const CloudSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSlashVariants[variant as keyof typeof CloudSlashVariants]
      ?? CloudSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSlashIcon instead. */
export { CloudSlashIcon as CloudSlash };

const CloudSnowVariants = {
  "duo-semibold": CloudSnowIconDuoSemibold,
  "fill-semibold": CloudSnowIconFillSemibold,
  "semibold": CloudSnowIconSemibold,
};

export const CloudSnowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSnowVariants[variant as keyof typeof CloudSnowVariants]
      ?? CloudSnowVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSnowIcon instead. */
export { CloudSnowIcon as CloudSnow };

const CloudSunVariants = {
  "duo-semibold": CloudSunIconDuoSemibold,
  "fill-semibold": CloudSunIconFillSemibold,
  "semibold": CloudSunIconSemibold,
};

export const CloudSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSunVariants[variant as keyof typeof CloudSunVariants]
      ?? CloudSunVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSunIcon instead. */
export { CloudSunIcon as CloudSun };

const CodeVariants = {
  "duo-semibold": CodeIconDuoSemibold,
  "fill-semibold": CodeIconFillSemibold,
  "semibold": CodeIconSemibold,
};

export const CodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeVariants[variant as keyof typeof CodeVariants]
      ?? CodeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeIcon instead. */
export { CodeIcon as Code };

const CoffeeVariants = {
  "duo-semibold": CoffeeIconDuoSemibold,
  "fill-semibold": CoffeeIconFillSemibold,
  "semibold": CoffeeIconSemibold,
};

export const CoffeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffeeVariants[variant as keyof typeof CoffeeVariants]
      ?? CoffeeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffeeIcon instead. */
export { CoffeeIcon as Coffee };

const CogVariants = {
  "duo-semibold": CogIconDuoSemibold,
  "fill-semibold": CogIconFillSemibold,
  "semibold": CogIconSemibold,
};

export const CogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CogVariants[variant as keyof typeof CogVariants]
      ?? CogVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CogIcon instead. */
export { CogIcon as Cog };

const CommandVariants = {
  "duo-semibold": CommandIconDuoSemibold,
  "fill-semibold": CommandIconFillSemibold,
  "semibold": CommandIconSemibold,
};

export const CommandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommandVariants[variant as keyof typeof CommandVariants]
      ?? CommandVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommandIcon instead. */
export { CommandIcon as Command };

const CommentVariants = {
  "duo-semibold": CommentIconDuoSemibold,
  "fill-semibold": CommentIconFillSemibold,
  "semibold": CommentIconSemibold,
};

export const CommentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentVariants[variant as keyof typeof CommentVariants]
      ?? CommentVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentIcon instead. */
export { CommentIcon as Comment };

const CommentSlashVariants = {
  "duo-semibold": CommentSlashIconDuoSemibold,
  "fill-semibold": CommentSlashIconFillSemibold,
  "semibold": CommentSlashIconSemibold,
};

export const CommentSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentSlashVariants[variant as keyof typeof CommentSlashVariants]
      ?? CommentSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentSlashIcon instead. */
export { CommentSlashIcon as CommentSlash };

const CommentsVariants = {
  "duo-semibold": CommentsIconDuoSemibold,
  "fill-semibold": CommentsIconFillSemibold,
  "semibold": CommentsIconSemibold,
};

export const CommentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsVariants[variant as keyof typeof CommentsVariants]
      ?? CommentsVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsIcon instead. */
export { CommentsIcon as Comments };

const CompactDiscVariants = {
  "duo-semibold": CompactDiscIconDuoSemibold,
  "fill-semibold": CompactDiscIconFillSemibold,
  "semibold": CompactDiscIconSemibold,
};

export const CompactDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompactDiscVariants[variant as keyof typeof CompactDiscVariants]
      ?? CompactDiscVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompactDiscIcon instead. */
export { CompactDiscIcon as CompactDisc };

const CompassVariants = {
  "duo-semibold": CompassIconDuoSemibold,
  "fill-semibold": CompassIconFillSemibold,
  "semibold": CompassIconSemibold,
};

export const CompassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompassVariants[variant as keyof typeof CompassVariants]
      ?? CompassVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompassIcon instead. */
export { CompassIcon as Compass };

const CompressVariants = {
  "duo-semibold": CompressIconDuoSemibold,
  "fill-semibold": CompressIconFillSemibold,
  "semibold": CompressIconSemibold,
};

export const CompressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressVariants[variant as keyof typeof CompressVariants]
      ?? CompressVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressIcon instead. */
export { CompressIcon as Compress };

const ComputerClassicVariants = {
  "duo-semibold": ComputerClassicIconDuoSemibold,
  "fill-semibold": ComputerClassicIconFillSemibold,
  "semibold": ComputerClassicIconSemibold,
};

export const ComputerClassicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerClassicVariants[variant as keyof typeof ComputerClassicVariants]
      ?? ComputerClassicVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerClassicIcon instead. */
export { ComputerClassicIcon as ComputerClassic };

const CopyVariants = {
  "duo-semibold": CopyIconDuoSemibold,
  "fill-semibold": CopyIconFillSemibold,
  "semibold": CopyIconSemibold,
};

export const CopyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CopyVariants[variant as keyof typeof CopyVariants]
      ?? CopyVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CopyIcon instead. */
export { CopyIcon as Copy };

const CreditCardVariants = {
  "duo-semibold": CreditCardIconDuoSemibold,
  "fill-semibold": CreditCardIconFillSemibold,
  "semibold": CreditCardIconSemibold,
};

export const CreditCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreditCardVariants[variant as keyof typeof CreditCardVariants]
      ?? CreditCardVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreditCardIcon instead. */
export { CreditCardIcon as CreditCard };

const CrownVariants = {
  "duo-semibold": CrownIconDuoSemibold,
  "fill-semibold": CrownIconFillSemibold,
  "semibold": CrownIconSemibold,
};

export const CrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrownVariants[variant as keyof typeof CrownVariants]
      ?? CrownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrownIcon instead. */
export { CrownIcon as Crown };

const CutVariants = {
  "duo-semibold": CutIconDuoSemibold,
  "fill-semibold": CutIconFillSemibold,
  "semibold": CutIconSemibold,
};

export const CutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutVariants[variant as keyof typeof CutVariants]
      ?? CutVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutIcon instead. */
export { CutIcon as Cut };

const CutleryVariants = {
  "duo-semibold": CutleryIconDuoSemibold,
  "fill-semibold": CutleryIconFillSemibold,
  "semibold": CutleryIconSemibold,
};

export const CutleryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutleryVariants[variant as keyof typeof CutleryVariants]
      ?? CutleryVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutleryIcon instead. */
export { CutleryIcon as Cutlery };
