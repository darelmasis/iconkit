import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  BackwardIconDuoRegular,
  BackwardIconFillRegular,
  BackwardIconRegular,
  BackwardStepIconDuoRegular,
  BackwardStepIconFillRegular,
  BackwardStepIconRegular,
  BagShoppingIconDuoRegular,
  BagShoppingIconFillRegular,
  BagShoppingIconRegular,
  BarChartIconDuoRegular,
  BarChartIconFillRegular,
  BarChartIconRegular,
  BarsIconDuoRegular,
  BarsIconFillRegular,
  BarsIconRegular,
  Battery0IconDuoRegular,
  Battery0IconFillRegular,
  Battery0IconRegular,
  Battery1IconDuoRegular,
  Battery1IconFillRegular,
  Battery1IconRegular,
  Battery3IconDuoRegular,
  Battery3IconFillRegular,
  Battery3IconRegular,
  Battery4IconDuoRegular,
  Battery4IconFillRegular,
  Battery4IconRegular,
  BatteryBoltIconDuoRegular,
  BatteryBoltIconFillRegular,
  BatteryBoltIconRegular,
  BedIconDuoRegular,
  BedIconFillRegular,
  BedIconRegular,
  BellIconDuoRegular,
  BellIconFillRegular,
  BellIconRegular,
  BikingIconDuoRegular,
  BikingIconFillRegular,
  BikingIconRegular,
  BirthdayCakeIconDuoRegular,
  BirthdayCakeIconFillRegular,
  BirthdayCakeIconRegular,
  BlockQuoteIconDuoRegular,
  BlockQuoteIconFillRegular,
  BlockQuoteIconRegular,
  BoldIconDuoRegular,
  BoldIconFillRegular,
  BoldIconRegular,
  BoltIconDuoRegular,
  BoltIconFillRegular,
  BoltIconRegular,
  BombIconDuoRegular,
  BombIconFillRegular,
  BombIconRegular,
  BookIconDuoRegular,
  BookIconFillRegular,
  BookIconRegular,
  BookOpenIconDuoRegular,
  BookOpenIconFillRegular,
  BookOpenIconRegular,
  BookmarkIconDuoRegular,
  BookmarkIconFillRegular,
  BookmarkIconRegular,
  BoxIconDuoRegular,
  BoxIconFillRegular,
  BoxIconRegular,
  BugIconDuoRegular,
  BugIconFillRegular,
  BugIconRegular,
  BuildingIconDuoRegular,
  BuildingIconFillRegular,
  BuildingIconRegular,
  BusIconDuoRegular,
  BusIconFillRegular,
  BusIconRegular,
} from "../../../icons/static/jelly/b.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const BackwardVariants = {
  "duo-regular": BackwardIconDuoRegular,
  "fill-regular": BackwardIconFillRegular,
  "regular": BackwardIconRegular,
};

export const BackwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardVariants[variant as keyof typeof BackwardVariants]
      ?? BackwardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardIcon instead. */
export { BackwardIcon as Backward };

const BackwardStepVariants = {
  "duo-regular": BackwardStepIconDuoRegular,
  "fill-regular": BackwardStepIconFillRegular,
  "regular": BackwardStepIconRegular,
};

export const BackwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardStepVariants[variant as keyof typeof BackwardStepVariants]
      ?? BackwardStepVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardStepIcon instead. */
export { BackwardStepIcon as BackwardStep };

const BagShoppingVariants = {
  "duo-regular": BagShoppingIconDuoRegular,
  "fill-regular": BagShoppingIconFillRegular,
  "regular": BagShoppingIconRegular,
};

export const BagShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagShoppingVariants[variant as keyof typeof BagShoppingVariants]
      ?? BagShoppingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagShoppingIcon instead. */
export { BagShoppingIcon as BagShopping };

const BarChartVariants = {
  "duo-regular": BarChartIconDuoRegular,
  "fill-regular": BarChartIconFillRegular,
  "regular": BarChartIconRegular,
};

export const BarChartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarChartVariants[variant as keyof typeof BarChartVariants]
      ?? BarChartVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarChartIcon instead. */
export { BarChartIcon as BarChart };

const BarsVariants = {
  "duo-regular": BarsIconDuoRegular,
  "fill-regular": BarsIconFillRegular,
  "regular": BarsIconRegular,
};

export const BarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarsVariants[variant as keyof typeof BarsVariants]
      ?? BarsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarsIcon instead. */
export { BarsIcon as Bars };

const Battery0Variants = {
  "duo-regular": Battery0IconDuoRegular,
  "fill-regular": Battery0IconFillRegular,
  "regular": Battery0IconRegular,
};

export const Battery0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery0Variants[variant as keyof typeof Battery0Variants]
      ?? Battery0Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery0Icon instead. */
export { Battery0Icon as Battery0 };

const Battery1Variants = {
  "duo-regular": Battery1IconDuoRegular,
  "fill-regular": Battery1IconFillRegular,
  "regular": Battery1IconRegular,
};

export const Battery1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery1Variants[variant as keyof typeof Battery1Variants]
      ?? Battery1Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery1Icon instead. */
export { Battery1Icon as Battery1 };

const Battery3Variants = {
  "duo-regular": Battery3IconDuoRegular,
  "fill-regular": Battery3IconFillRegular,
  "regular": Battery3IconRegular,
};

export const Battery3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery3Variants[variant as keyof typeof Battery3Variants]
      ?? Battery3Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery3Icon instead. */
export { Battery3Icon as Battery3 };

const Battery4Variants = {
  "duo-regular": Battery4IconDuoRegular,
  "fill-regular": Battery4IconFillRegular,
  "regular": Battery4IconRegular,
};

export const Battery4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery4Variants[variant as keyof typeof Battery4Variants]
      ?? Battery4Variants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery4Icon instead. */
export { Battery4Icon as Battery4 };

const BatteryBoltVariants = {
  "duo-regular": BatteryBoltIconDuoRegular,
  "fill-regular": BatteryBoltIconFillRegular,
  "regular": BatteryBoltIconRegular,
};

export const BatteryBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatteryBoltVariants[variant as keyof typeof BatteryBoltVariants]
      ?? BatteryBoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatteryBoltIcon instead. */
export { BatteryBoltIcon as BatteryBolt };

const BedVariants = {
  "duo-regular": BedIconDuoRegular,
  "fill-regular": BedIconFillRegular,
  "regular": BedIconRegular,
};

export const BedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedVariants[variant as keyof typeof BedVariants]
      ?? BedVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedIcon instead. */
export { BedIcon as Bed };

const BellVariants = {
  "duo-regular": BellIconDuoRegular,
  "fill-regular": BellIconFillRegular,
  "regular": BellIconRegular,
};

export const BellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellVariants[variant as keyof typeof BellVariants]
      ?? BellVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellIcon instead. */
export { BellIcon as Bell };

const BikingVariants = {
  "duo-regular": BikingIconDuoRegular,
  "fill-regular": BikingIconFillRegular,
  "regular": BikingIconRegular,
};

export const BikingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BikingVariants[variant as keyof typeof BikingVariants]
      ?? BikingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BikingIcon instead. */
export { BikingIcon as Biking };

const BirthdayCakeVariants = {
  "duo-regular": BirthdayCakeIconDuoRegular,
  "fill-regular": BirthdayCakeIconFillRegular,
  "regular": BirthdayCakeIconRegular,
};

export const BirthdayCakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BirthdayCakeVariants[variant as keyof typeof BirthdayCakeVariants]
      ?? BirthdayCakeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BirthdayCakeIcon instead. */
export { BirthdayCakeIcon as BirthdayCake };

const BlockQuoteVariants = {
  "duo-regular": BlockQuoteIconDuoRegular,
  "fill-regular": BlockQuoteIconFillRegular,
  "regular": BlockQuoteIconRegular,
};

export const BlockQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlockQuoteVariants[variant as keyof typeof BlockQuoteVariants]
      ?? BlockQuoteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlockQuoteIcon instead. */
export { BlockQuoteIcon as BlockQuote };

const BoldVariants = {
  "duo-regular": BoldIconDuoRegular,
  "fill-regular": BoldIconFillRegular,
  "regular": BoldIconRegular,
};

export const BoldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoldVariants[variant as keyof typeof BoldVariants]
      ?? BoldVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoldIcon instead. */
export { BoldIcon as Bold };

const BoltVariants = {
  "duo-regular": BoltIconDuoRegular,
  "fill-regular": BoltIconFillRegular,
  "regular": BoltIconRegular,
};

export const BoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoltVariants[variant as keyof typeof BoltVariants]
      ?? BoltVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoltIcon instead. */
export { BoltIcon as Bolt };

const BombVariants = {
  "duo-regular": BombIconDuoRegular,
  "fill-regular": BombIconFillRegular,
  "regular": BombIconRegular,
};

export const BombIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BombVariants[variant as keyof typeof BombVariants]
      ?? BombVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BombIcon instead. */
export { BombIcon as Bomb };

const BookVariants = {
  "duo-regular": BookIconDuoRegular,
  "fill-regular": BookIconFillRegular,
  "regular": BookIconRegular,
};

export const BookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookVariants[variant as keyof typeof BookVariants]
      ?? BookVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookIcon instead. */
export { BookIcon as Book };

const BookOpenVariants = {
  "duo-regular": BookOpenIconDuoRegular,
  "fill-regular": BookOpenIconFillRegular,
  "regular": BookOpenIconRegular,
};

export const BookOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookOpenVariants[variant as keyof typeof BookOpenVariants]
      ?? BookOpenVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookOpenIcon instead. */
export { BookOpenIcon as BookOpen };

const BookmarkVariants = {
  "duo-regular": BookmarkIconDuoRegular,
  "fill-regular": BookmarkIconFillRegular,
  "regular": BookmarkIconRegular,
};

export const BookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookmarkVariants[variant as keyof typeof BookmarkVariants]
      ?? BookmarkVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookmarkIcon instead. */
export { BookmarkIcon as Bookmark };

const BoxVariants = {
  "duo-regular": BoxIconDuoRegular,
  "fill-regular": BoxIconFillRegular,
  "regular": BoxIconRegular,
};

export const BoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxVariants[variant as keyof typeof BoxVariants]
      ?? BoxVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxIcon instead. */
export { BoxIcon as Box };

const BugVariants = {
  "duo-regular": BugIconDuoRegular,
  "fill-regular": BugIconFillRegular,
  "regular": BugIconRegular,
};

export const BugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BugVariants[variant as keyof typeof BugVariants]
      ?? BugVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BugIcon instead. */
export { BugIcon as Bug };

const BuildingVariants = {
  "duo-regular": BuildingIconDuoRegular,
  "fill-regular": BuildingIconFillRegular,
  "regular": BuildingIconRegular,
};

export const BuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingVariants[variant as keyof typeof BuildingVariants]
      ?? BuildingVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingIcon instead. */
export { BuildingIcon as Building };

const BusVariants = {
  "duo-regular": BusIconDuoRegular,
  "fill-regular": BusIconFillRegular,
  "regular": BusIconRegular,
};

export const BusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusVariants[variant as keyof typeof BusVariants]
      ?? BusVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusIcon instead. */
export { BusIcon as Bus };
