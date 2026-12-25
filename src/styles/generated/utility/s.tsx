import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  ScreencastIconDuoSemibold,
  ScreencastIconFillSemibold,
  ScreencastIconSemibold,
  ServerIconDuoSemibold,
  ServerIconFillSemibold,
  ServerIconSemibold,
  ShareAltIconDuoSemibold,
  ShareAltIconFillSemibold,
  ShareAltIconSemibold,
  ShieldIconDuoSemibold,
  ShieldIconFillSemibold,
  ShieldIconSemibold,
  ShieldAltIconDuoSemibold,
  ShieldAltIconFillSemibold,
  ShieldAltIconSemibold,
  ShieldCheckIconDuoSemibold,
  ShieldCheckIconFillSemibold,
  ShieldCheckIconSemibold,
  ShieldSlashIconDuoSemibold,
  ShieldSlashIconFillSemibold,
  ShieldSlashIconSemibold,
  ShipIconDuoSemibold,
  ShipIconFillSemibold,
  ShipIconSemibold,
  ShirtIconDuoSemibold,
  ShirtIconFillSemibold,
  ShirtIconSemibold,
  ShopIconDuoSemibold,
  ShopIconFillSemibold,
  ShopIconSemibold,
  ShredderIconDuoSemibold,
  ShredderIconFillSemibold,
  ShredderIconSemibold,
  SignalIconDuoSemibold,
  SignalIconFillSemibold,
  SignalIconSemibold,
  Signal1IconDuoSemibold,
  Signal1IconFillSemibold,
  Signal1IconSemibold,
  Signal2IconDuoSemibold,
  Signal2IconFillSemibold,
  Signal2IconSemibold,
  Signal3IconDuoSemibold,
  Signal3IconFillSemibold,
  Signal3IconSemibold,
  SignalSlashIconDuoSemibold,
  SignalSlashIconFillSemibold,
  SignalSlashIconSemibold,
  SkullIconDuoSemibold,
  SkullIconFillSemibold,
  SkullIconSemibold,
  SkullCrossbonesIconDuoSemibold,
  SkullCrossbonesIconFillSemibold,
  SkullCrossbonesIconSemibold,
  SlidersIconDuoSemibold,
  SlidersIconFillSemibold,
  SlidersIconSemibold,
  SnowflakeIconDuoSemibold,
  SnowflakeIconFillSemibold,
  SnowflakeIconSemibold,
  SortIconDuoSemibold,
  SortIconFillSemibold,
  SortIconSemibold,
  SparklesIconDuoSemibold,
  SparklesIconFillSemibold,
  SparklesIconSemibold,
  SpeakerIconDuoSemibold,
  SpeakerIconFillSemibold,
  SpeakerIconSemibold,
  SquareIconDuoSemibold,
  SquareIconFillSemibold,
  SquareIconSemibold,
  StarIconDuoSemibold,
  StarIconFillSemibold,
  StarIconSemibold,
  StarHalfIconDuoSemibold,
  StarHalfIconFillSemibold,
  StarHalfIconSemibold,
  StopIconDuoSemibold,
  StopIconFillSemibold,
  StopIconSemibold,
  StopwatchIconDuoSemibold,
  StopwatchIconFillSemibold,
  StopwatchIconSemibold,
  StoreIconDuoSemibold,
  StoreIconFillSemibold,
  StoreIconSemibold,
  StrikethroughIconDuoSemibold,
  StrikethroughIconFillSemibold,
  StrikethroughIconSemibold,
  SubwayIconDuoSemibold,
  SubwayIconFillSemibold,
  SubwayIconSemibold,
  SuitcaseIconDuoSemibold,
  SuitcaseIconFillSemibold,
  SuitcaseIconSemibold,
  SunIconDuoSemibold,
  SunIconFillSemibold,
  SunIconSemibold,
} from "../../../icons/static/utility/s.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const ScreencastVariants = {
  "duo-semibold": ScreencastIconDuoSemibold,
  "fill-semibold": ScreencastIconFillSemibold,
  "semibold": ScreencastIconSemibold,
};

export const ScreencastIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ScreencastVariants[variant as keyof typeof ScreencastVariants]
      ?? ScreencastVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ScreencastIcon instead. */
export { ScreencastIcon as Screencast };

const ServerVariants = {
  "duo-semibold": ServerIconDuoSemibold,
  "fill-semibold": ServerIconFillSemibold,
  "semibold": ServerIconSemibold,
};

export const ServerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ServerVariants[variant as keyof typeof ServerVariants]
      ?? ServerVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ServerIcon instead. */
export { ServerIcon as Server };

const ShareAltVariants = {
  "duo-semibold": ShareAltIconDuoSemibold,
  "fill-semibold": ShareAltIconFillSemibold,
  "semibold": ShareAltIconSemibold,
};

export const ShareAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShareAltVariants[variant as keyof typeof ShareAltVariants]
      ?? ShareAltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShareAltIcon instead. */
export { ShareAltIcon as ShareAlt };

const ShieldVariants = {
  "duo-semibold": ShieldIconDuoSemibold,
  "fill-semibold": ShieldIconFillSemibold,
  "semibold": ShieldIconSemibold,
};

export const ShieldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldVariants[variant as keyof typeof ShieldVariants]
      ?? ShieldVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldIcon instead. */
export { ShieldIcon as Shield };

const ShieldAltVariants = {
  "duo-semibold": ShieldAltIconDuoSemibold,
  "fill-semibold": ShieldAltIconFillSemibold,
  "semibold": ShieldAltIconSemibold,
};

export const ShieldAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldAltVariants[variant as keyof typeof ShieldAltVariants]
      ?? ShieldAltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldAltIcon instead. */
export { ShieldAltIcon as ShieldAlt };

const ShieldCheckVariants = {
  "duo-semibold": ShieldCheckIconDuoSemibold,
  "fill-semibold": ShieldCheckIconFillSemibold,
  "semibold": ShieldCheckIconSemibold,
};

export const ShieldCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldCheckVariants[variant as keyof typeof ShieldCheckVariants]
      ?? ShieldCheckVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldCheckIcon instead. */
export { ShieldCheckIcon as ShieldCheck };

const ShieldSlashVariants = {
  "duo-semibold": ShieldSlashIconDuoSemibold,
  "fill-semibold": ShieldSlashIconFillSemibold,
  "semibold": ShieldSlashIconSemibold,
};

export const ShieldSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShieldSlashVariants[variant as keyof typeof ShieldSlashVariants]
      ?? ShieldSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShieldSlashIcon instead. */
export { ShieldSlashIcon as ShieldSlash };

const ShipVariants = {
  "duo-semibold": ShipIconDuoSemibold,
  "fill-semibold": ShipIconFillSemibold,
  "semibold": ShipIconSemibold,
};

export const ShipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShipVariants[variant as keyof typeof ShipVariants]
      ?? ShipVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShipIcon instead. */
export { ShipIcon as Ship };

const ShirtVariants = {
  "duo-semibold": ShirtIconDuoSemibold,
  "fill-semibold": ShirtIconFillSemibold,
  "semibold": ShirtIconSemibold,
};

export const ShirtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShirtVariants[variant as keyof typeof ShirtVariants]
      ?? ShirtVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShirtIcon instead. */
export { ShirtIcon as Shirt };

const ShopVariants = {
  "duo-semibold": ShopIconDuoSemibold,
  "fill-semibold": ShopIconFillSemibold,
  "semibold": ShopIconSemibold,
};

export const ShopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShopVariants[variant as keyof typeof ShopVariants]
      ?? ShopVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShopIcon instead. */
export { ShopIcon as Shop };

const ShredderVariants = {
  "duo-semibold": ShredderIconDuoSemibold,
  "fill-semibold": ShredderIconFillSemibold,
  "semibold": ShredderIconSemibold,
};

export const ShredderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ShredderVariants[variant as keyof typeof ShredderVariants]
      ?? ShredderVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ShredderIcon instead. */
export { ShredderIcon as Shredder };

const SignalVariants = {
  "duo-semibold": SignalIconDuoSemibold,
  "fill-semibold": SignalIconFillSemibold,
  "semibold": SignalIconSemibold,
};

export const SignalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalVariants[variant as keyof typeof SignalVariants]
      ?? SignalVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalIcon instead. */
export { SignalIcon as Signal };

const Signal1Variants = {
  "duo-semibold": Signal1IconDuoSemibold,
  "fill-semibold": Signal1IconFillSemibold,
  "semibold": Signal1IconSemibold,
};

export const Signal1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Signal1Variants[variant as keyof typeof Signal1Variants]
      ?? Signal1Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Signal1Icon instead. */
export { Signal1Icon as Signal1 };

const Signal2Variants = {
  "duo-semibold": Signal2IconDuoSemibold,
  "fill-semibold": Signal2IconFillSemibold,
  "semibold": Signal2IconSemibold,
};

export const Signal2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Signal2Variants[variant as keyof typeof Signal2Variants]
      ?? Signal2Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Signal2Icon instead. */
export { Signal2Icon as Signal2 };

const Signal3Variants = {
  "duo-semibold": Signal3IconDuoSemibold,
  "fill-semibold": Signal3IconFillSemibold,
  "semibold": Signal3IconSemibold,
};

export const Signal3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Signal3Variants[variant as keyof typeof Signal3Variants]
      ?? Signal3Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Signal3Icon instead. */
export { Signal3Icon as Signal3 };

const SignalSlashVariants = {
  "duo-semibold": SignalSlashIconDuoSemibold,
  "fill-semibold": SignalSlashIconFillSemibold,
  "semibold": SignalSlashIconSemibold,
};

export const SignalSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SignalSlashVariants[variant as keyof typeof SignalSlashVariants]
      ?? SignalSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SignalSlashIcon instead. */
export { SignalSlashIcon as SignalSlash };

const SkullVariants = {
  "duo-semibold": SkullIconDuoSemibold,
  "fill-semibold": SkullIconFillSemibold,
  "semibold": SkullIconSemibold,
};

export const SkullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullVariants[variant as keyof typeof SkullVariants]
      ?? SkullVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullIcon instead. */
export { SkullIcon as Skull };

const SkullCrossbonesVariants = {
  "duo-semibold": SkullCrossbonesIconDuoSemibold,
  "fill-semibold": SkullCrossbonesIconFillSemibold,
  "semibold": SkullCrossbonesIconSemibold,
};

export const SkullCrossbonesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SkullCrossbonesVariants[variant as keyof typeof SkullCrossbonesVariants]
      ?? SkullCrossbonesVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SkullCrossbonesIcon instead. */
export { SkullCrossbonesIcon as SkullCrossbones };

const SlidersVariants = {
  "duo-semibold": SlidersIconDuoSemibold,
  "fill-semibold": SlidersIconFillSemibold,
  "semibold": SlidersIconSemibold,
};

export const SlidersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SlidersVariants[variant as keyof typeof SlidersVariants]
      ?? SlidersVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SlidersIcon instead. */
export { SlidersIcon as Sliders };

const SnowflakeVariants = {
  "duo-semibold": SnowflakeIconDuoSemibold,
  "fill-semibold": SnowflakeIconFillSemibold,
  "semibold": SnowflakeIconSemibold,
};

export const SnowflakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SnowflakeVariants[variant as keyof typeof SnowflakeVariants]
      ?? SnowflakeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SnowflakeIcon instead. */
export { SnowflakeIcon as Snowflake };

const SortVariants = {
  "duo-semibold": SortIconDuoSemibold,
  "fill-semibold": SortIconFillSemibold,
  "semibold": SortIconSemibold,
};

export const SortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SortVariants[variant as keyof typeof SortVariants]
      ?? SortVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SortIcon instead. */
export { SortIcon as Sort };

const SparklesVariants = {
  "duo-semibold": SparklesIconDuoSemibold,
  "fill-semibold": SparklesIconFillSemibold,
  "semibold": SparklesIconSemibold,
};

export const SparklesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SparklesVariants[variant as keyof typeof SparklesVariants]
      ?? SparklesVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SparklesIcon instead. */
export { SparklesIcon as Sparkles };

const SpeakerVariants = {
  "duo-semibold": SpeakerIconDuoSemibold,
  "fill-semibold": SpeakerIconFillSemibold,
  "semibold": SpeakerIconSemibold,
};

export const SpeakerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SpeakerVariants[variant as keyof typeof SpeakerVariants]
      ?? SpeakerVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SpeakerIcon instead. */
export { SpeakerIcon as Speaker };

const SquareVariants = {
  "duo-semibold": SquareIconDuoSemibold,
  "fill-semibold": SquareIconFillSemibold,
  "semibold": SquareIconSemibold,
};

export const SquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SquareVariants[variant as keyof typeof SquareVariants]
      ?? SquareVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SquareIcon instead. */
export { SquareIcon as Square };

const StarVariants = {
  "duo-semibold": StarIconDuoSemibold,
  "fill-semibold": StarIconFillSemibold,
  "semibold": StarIconSemibold,
};

export const StarIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarVariants[variant as keyof typeof StarVariants]
      ?? StarVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarIcon instead. */
export { StarIcon as Star };

const StarHalfVariants = {
  "duo-semibold": StarHalfIconDuoSemibold,
  "fill-semibold": StarHalfIconFillSemibold,
  "semibold": StarHalfIconSemibold,
};

export const StarHalfIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StarHalfVariants[variant as keyof typeof StarHalfVariants]
      ?? StarHalfVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StarHalfIcon instead. */
export { StarHalfIcon as StarHalf };

const StopVariants = {
  "duo-semibold": StopIconDuoSemibold,
  "fill-semibold": StopIconFillSemibold,
  "semibold": StopIconSemibold,
};

export const StopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopVariants[variant as keyof typeof StopVariants]
      ?? StopVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopIcon instead. */
export { StopIcon as Stop };

const StopwatchVariants = {
  "duo-semibold": StopwatchIconDuoSemibold,
  "fill-semibold": StopwatchIconFillSemibold,
  "semibold": StopwatchIconSemibold,
};

export const StopwatchIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StopwatchVariants[variant as keyof typeof StopwatchVariants]
      ?? StopwatchVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StopwatchIcon instead. */
export { StopwatchIcon as Stopwatch };

const StoreVariants = {
  "duo-semibold": StoreIconDuoSemibold,
  "fill-semibold": StoreIconFillSemibold,
  "semibold": StoreIconSemibold,
};

export const StoreIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StoreVariants[variant as keyof typeof StoreVariants]
      ?? StoreVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StoreIcon instead. */
export { StoreIcon as Store };

const StrikethroughVariants = {
  "duo-semibold": StrikethroughIconDuoSemibold,
  "fill-semibold": StrikethroughIconFillSemibold,
  "semibold": StrikethroughIconSemibold,
};

export const StrikethroughIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = StrikethroughVariants[variant as keyof typeof StrikethroughVariants]
      ?? StrikethroughVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use StrikethroughIcon instead. */
export { StrikethroughIcon as Strikethrough };

const SubwayVariants = {
  "duo-semibold": SubwayIconDuoSemibold,
  "fill-semibold": SubwayIconFillSemibold,
  "semibold": SubwayIconSemibold,
};

export const SubwayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SubwayVariants[variant as keyof typeof SubwayVariants]
      ?? SubwayVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SubwayIcon instead. */
export { SubwayIcon as Subway };

const SuitcaseVariants = {
  "duo-semibold": SuitcaseIconDuoSemibold,
  "fill-semibold": SuitcaseIconFillSemibold,
  "semibold": SuitcaseIconSemibold,
};

export const SuitcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SuitcaseVariants[variant as keyof typeof SuitcaseVariants]
      ?? SuitcaseVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SuitcaseIcon instead. */
export { SuitcaseIcon as Suitcase };

const SunVariants = {
  "duo-semibold": SunIconDuoSemibold,
  "fill-semibold": SunIconFillSemibold,
  "semibold": SunIconSemibold,
};

export const SunIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = SunVariants[variant as keyof typeof SunVariants]
      ?? SunVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use SunIcon instead. */
export { SunIcon as Sun };
