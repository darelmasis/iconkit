import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  CalendarIconSemibold,
  CalendarCheckIconSemibold,
  CalendarPlusIconSemibold,
  CameraIconSemibold,
  CameraSlashIconSemibold,
  CartShoppingIconSemibold,
  ChainIconSemibold,
  ChartPieIconSemibold,
  ChartSimpleIconSemibold,
  CheckIconSemibold,
  CheckCircleIconSemibold,
  CircleIconSemibold,
  CircleDollarIconSemibold,
  CircleExclamationIconSemibold,
  CircleInfoIconSemibold,
  CirclePlusIconSemibold,
  CircleQuestionIconSemibold,
  CircleUserIconSemibold,
  ClipboardIconSemibold,
  ClipboardCheckIconSemibold,
  ClockIconSemibold,
  CloseIconSemibold,
  ClosedCaptioningIconSemibold,
  CloudIconSemibold,
  CloudArrowDownIconSemibold,
  CloudArrowUpIconSemibold,
  CloudBoltIconSemibold,
  CloudDrizzleIconSemibold,
  CloudMoonIconSemibold,
  CloudShowersIconSemibold,
  CloudSlashIconSemibold,
  CloudSnowIconSemibold,
  CloudSunIconSemibold,
  CodeIconSemibold,
  CoffeeIconSemibold,
  CogIconSemibold,
  CommandIconSemibold,
  CommentIconSemibold,
  CommentSlashIconSemibold,
  CommentsIconSemibold,
  CompactDiscIconSemibold,
  CompassIconSemibold,
  CompressIconSemibold,
  ComputerClassicIconSemibold,
  CopyIconSemibold,
  CreditCardIconSemibold,
  CrownIconSemibold,
  CutIconSemibold,
  CutleryIconSemibold,
} from "../../../icons/static/whiteboard/c.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const CalendarVariants = {
  "semibold": CalendarIconSemibold,
};

export const CalendarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarVariants[variant as keyof typeof CalendarVariants]
      ?? CalendarVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarIcon instead. */
export { CalendarIcon as Calendar };

const CalendarCheckVariants = {
  "semibold": CalendarCheckIconSemibold,
};

export const CalendarCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarCheckVariants[variant as keyof typeof CalendarCheckVariants]
      ?? CalendarCheckVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarCheckIcon instead. */
export { CalendarCheckIcon as CalendarCheck };

const CalendarPlusVariants = {
  "semibold": CalendarPlusIconSemibold,
};

export const CalendarPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CalendarPlusVariants[variant as keyof typeof CalendarPlusVariants]
      ?? CalendarPlusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CalendarPlusIcon instead. */
export { CalendarPlusIcon as CalendarPlus };

const CameraVariants = {
  "semibold": CameraIconSemibold,
};

export const CameraIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraVariants[variant as keyof typeof CameraVariants]
      ?? CameraVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraIcon instead. */
export { CameraIcon as Camera };

const CameraSlashVariants = {
  "semibold": CameraSlashIconSemibold,
};

export const CameraSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CameraSlashVariants[variant as keyof typeof CameraSlashVariants]
      ?? CameraSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CameraSlashIcon instead. */
export { CameraSlashIcon as CameraSlash };

const CartShoppingVariants = {
  "semibold": CartShoppingIconSemibold,
};

export const CartShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CartShoppingVariants[variant as keyof typeof CartShoppingVariants]
      ?? CartShoppingVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CartShoppingIcon instead. */
export { CartShoppingIcon as CartShopping };

const ChainVariants = {
  "semibold": ChainIconSemibold,
};

export const ChainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChainVariants[variant as keyof typeof ChainVariants]
      ?? ChainVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChainIcon instead. */
export { ChainIcon as Chain };

const ChartPieVariants = {
  "semibold": ChartPieIconSemibold,
};

export const ChartPieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartPieVariants[variant as keyof typeof ChartPieVariants]
      ?? ChartPieVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartPieIcon instead. */
export { ChartPieIcon as ChartPie };

const ChartSimpleVariants = {
  "semibold": ChartSimpleIconSemibold,
};

export const ChartSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ChartSimpleVariants[variant as keyof typeof ChartSimpleVariants]
      ?? ChartSimpleVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ChartSimpleIcon instead. */
export { ChartSimpleIcon as ChartSimple };

const CheckVariants = {
  "semibold": CheckIconSemibold,
};

export const CheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckVariants[variant as keyof typeof CheckVariants]
      ?? CheckVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckIcon instead. */
export { CheckIcon as Check };

const CheckCircleVariants = {
  "semibold": CheckCircleIconSemibold,
};

export const CheckCircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CheckCircleVariants[variant as keyof typeof CheckCircleVariants]
      ?? CheckCircleVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CheckCircleIcon instead. */
export { CheckCircleIcon as CheckCircle };

const CircleVariants = {
  "semibold": CircleIconSemibold,
};

export const CircleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleVariants[variant as keyof typeof CircleVariants]
      ?? CircleVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleIcon instead. */
export { CircleIcon as Circle };

const CircleDollarVariants = {
  "semibold": CircleDollarIconSemibold,
};

export const CircleDollarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleDollarVariants[variant as keyof typeof CircleDollarVariants]
      ?? CircleDollarVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleDollarIcon instead. */
export { CircleDollarIcon as CircleDollar };

const CircleExclamationVariants = {
  "semibold": CircleExclamationIconSemibold,
};

export const CircleExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleExclamationVariants[variant as keyof typeof CircleExclamationVariants]
      ?? CircleExclamationVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleExclamationIcon instead. */
export { CircleExclamationIcon as CircleExclamation };

const CircleInfoVariants = {
  "semibold": CircleInfoIconSemibold,
};

export const CircleInfoIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleInfoVariants[variant as keyof typeof CircleInfoVariants]
      ?? CircleInfoVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleInfoIcon instead. */
export { CircleInfoIcon as CircleInfo };

const CirclePlusVariants = {
  "semibold": CirclePlusIconSemibold,
};

export const CirclePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CirclePlusVariants[variant as keyof typeof CirclePlusVariants]
      ?? CirclePlusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CirclePlusIcon instead. */
export { CirclePlusIcon as CirclePlus };

const CircleQuestionVariants = {
  "semibold": CircleQuestionIconSemibold,
};

export const CircleQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleQuestionVariants[variant as keyof typeof CircleQuestionVariants]
      ?? CircleQuestionVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleQuestionIcon instead. */
export { CircleQuestionIcon as CircleQuestion };

const CircleUserVariants = {
  "semibold": CircleUserIconSemibold,
};

export const CircleUserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CircleUserVariants[variant as keyof typeof CircleUserVariants]
      ?? CircleUserVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CircleUserIcon instead. */
export { CircleUserIcon as CircleUser };

const ClipboardVariants = {
  "semibold": ClipboardIconSemibold,
};

export const ClipboardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardVariants[variant as keyof typeof ClipboardVariants]
      ?? ClipboardVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardIcon instead. */
export { ClipboardIcon as Clipboard };

const ClipboardCheckVariants = {
  "semibold": ClipboardCheckIconSemibold,
};

export const ClipboardCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClipboardCheckVariants[variant as keyof typeof ClipboardCheckVariants]
      ?? ClipboardCheckVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClipboardCheckIcon instead. */
export { ClipboardCheckIcon as ClipboardCheck };

const ClockVariants = {
  "semibold": ClockIconSemibold,
};

export const ClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClockVariants[variant as keyof typeof ClockVariants]
      ?? ClockVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClockIcon instead. */
export { ClockIcon as Clock };

const CloseVariants = {
  "semibold": CloseIconSemibold,
};

export const CloseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloseVariants[variant as keyof typeof CloseVariants]
      ?? CloseVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloseIcon instead. */
export { CloseIcon as Close };

const ClosedCaptioningVariants = {
  "semibold": ClosedCaptioningIconSemibold,
};

export const ClosedCaptioningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ClosedCaptioningVariants[variant as keyof typeof ClosedCaptioningVariants]
      ?? ClosedCaptioningVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ClosedCaptioningIcon instead. */
export { ClosedCaptioningIcon as ClosedCaptioning };

const CloudVariants = {
  "semibold": CloudIconSemibold,
};

export const CloudIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudVariants[variant as keyof typeof CloudVariants]
      ?? CloudVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudIcon instead. */
export { CloudIcon as Cloud };

const CloudArrowDownVariants = {
  "semibold": CloudArrowDownIconSemibold,
};

export const CloudArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudArrowDownVariants[variant as keyof typeof CloudArrowDownVariants]
      ?? CloudArrowDownVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudArrowDownIcon instead. */
export { CloudArrowDownIcon as CloudArrowDown };

const CloudArrowUpVariants = {
  "semibold": CloudArrowUpIconSemibold,
};

export const CloudArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudArrowUpVariants[variant as keyof typeof CloudArrowUpVariants]
      ?? CloudArrowUpVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudArrowUpIcon instead. */
export { CloudArrowUpIcon as CloudArrowUp };

const CloudBoltVariants = {
  "semibold": CloudBoltIconSemibold,
};

export const CloudBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudBoltVariants[variant as keyof typeof CloudBoltVariants]
      ?? CloudBoltVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudBoltIcon instead. */
export { CloudBoltIcon as CloudBolt };

const CloudDrizzleVariants = {
  "semibold": CloudDrizzleIconSemibold,
};

export const CloudDrizzleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudDrizzleVariants[variant as keyof typeof CloudDrizzleVariants]
      ?? CloudDrizzleVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudDrizzleIcon instead. */
export { CloudDrizzleIcon as CloudDrizzle };

const CloudMoonVariants = {
  "semibold": CloudMoonIconSemibold,
};

export const CloudMoonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudMoonVariants[variant as keyof typeof CloudMoonVariants]
      ?? CloudMoonVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudMoonIcon instead. */
export { CloudMoonIcon as CloudMoon };

const CloudShowersVariants = {
  "semibold": CloudShowersIconSemibold,
};

export const CloudShowersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudShowersVariants[variant as keyof typeof CloudShowersVariants]
      ?? CloudShowersVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudShowersIcon instead. */
export { CloudShowersIcon as CloudShowers };

const CloudSlashVariants = {
  "semibold": CloudSlashIconSemibold,
};

export const CloudSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSlashVariants[variant as keyof typeof CloudSlashVariants]
      ?? CloudSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSlashIcon instead. */
export { CloudSlashIcon as CloudSlash };

const CloudSnowVariants = {
  "semibold": CloudSnowIconSemibold,
};

export const CloudSnowIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSnowVariants[variant as keyof typeof CloudSnowVariants]
      ?? CloudSnowVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSnowIcon instead. */
export { CloudSnowIcon as CloudSnow };

const CloudSunVariants = {
  "semibold": CloudSunIconSemibold,
};

export const CloudSunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CloudSunVariants[variant as keyof typeof CloudSunVariants]
      ?? CloudSunVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CloudSunIcon instead. */
export { CloudSunIcon as CloudSun };

const CodeVariants = {
  "semibold": CodeIconSemibold,
};

export const CodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CodeVariants[variant as keyof typeof CodeVariants]
      ?? CodeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CodeIcon instead. */
export { CodeIcon as Code };

const CoffeeVariants = {
  "semibold": CoffeeIconSemibold,
};

export const CoffeeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CoffeeVariants[variant as keyof typeof CoffeeVariants]
      ?? CoffeeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CoffeeIcon instead. */
export { CoffeeIcon as Coffee };

const CogVariants = {
  "semibold": CogIconSemibold,
};

export const CogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CogVariants[variant as keyof typeof CogVariants]
      ?? CogVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CogIcon instead. */
export { CogIcon as Cog };

const CommandVariants = {
  "semibold": CommandIconSemibold,
};

export const CommandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommandVariants[variant as keyof typeof CommandVariants]
      ?? CommandVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommandIcon instead. */
export { CommandIcon as Command };

const CommentVariants = {
  "semibold": CommentIconSemibold,
};

export const CommentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentVariants[variant as keyof typeof CommentVariants]
      ?? CommentVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentIcon instead. */
export { CommentIcon as Comment };

const CommentSlashVariants = {
  "semibold": CommentSlashIconSemibold,
};

export const CommentSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentSlashVariants[variant as keyof typeof CommentSlashVariants]
      ?? CommentSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentSlashIcon instead. */
export { CommentSlashIcon as CommentSlash };

const CommentsVariants = {
  "semibold": CommentsIconSemibold,
};

export const CommentsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CommentsVariants[variant as keyof typeof CommentsVariants]
      ?? CommentsVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CommentsIcon instead. */
export { CommentsIcon as Comments };

const CompactDiscVariants = {
  "semibold": CompactDiscIconSemibold,
};

export const CompactDiscIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompactDiscVariants[variant as keyof typeof CompactDiscVariants]
      ?? CompactDiscVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompactDiscIcon instead. */
export { CompactDiscIcon as CompactDisc };

const CompassVariants = {
  "semibold": CompassIconSemibold,
};

export const CompassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompassVariants[variant as keyof typeof CompassVariants]
      ?? CompassVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompassIcon instead. */
export { CompassIcon as Compass };

const CompressVariants = {
  "semibold": CompressIconSemibold,
};

export const CompressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CompressVariants[variant as keyof typeof CompressVariants]
      ?? CompressVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CompressIcon instead. */
export { CompressIcon as Compress };

const ComputerClassicVariants = {
  "semibold": ComputerClassicIconSemibold,
};

export const ComputerClassicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ComputerClassicVariants[variant as keyof typeof ComputerClassicVariants]
      ?? ComputerClassicVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ComputerClassicIcon instead. */
export { ComputerClassicIcon as ComputerClassic };

const CopyVariants = {
  "semibold": CopyIconSemibold,
};

export const CopyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CopyVariants[variant as keyof typeof CopyVariants]
      ?? CopyVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CopyIcon instead. */
export { CopyIcon as Copy };

const CreditCardVariants = {
  "semibold": CreditCardIconSemibold,
};

export const CreditCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CreditCardVariants[variant as keyof typeof CreditCardVariants]
      ?? CreditCardVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CreditCardIcon instead. */
export { CreditCardIcon as CreditCard };

const CrownVariants = {
  "semibold": CrownIconSemibold,
};

export const CrownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CrownVariants[variant as keyof typeof CrownVariants]
      ?? CrownVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CrownIcon instead. */
export { CrownIcon as Crown };

const CutVariants = {
  "semibold": CutIconSemibold,
};

export const CutIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutVariants[variant as keyof typeof CutVariants]
      ?? CutVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutIcon instead. */
export { CutIcon as Cut };

const CutleryVariants = {
  "semibold": CutleryIconSemibold,
};

export const CutleryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = CutleryVariants[variant as keyof typeof CutleryVariants]
      ?? CutleryVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use CutleryIcon instead. */
export { CutleryIcon as Cutlery };
