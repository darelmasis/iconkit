import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  BackwardIconDuoSemibold,
  BackwardIconFillSemibold,
  BackwardIconSemibold,
  BackwardStepIconDuoSemibold,
  BackwardStepIconFillSemibold,
  BackwardStepIconSemibold,
  BagShoppingIconDuoSemibold,
  BagShoppingIconFillSemibold,
  BagShoppingIconSemibold,
  BarsIconDuoSemibold,
  BarsIconFillSemibold,
  BarsIconSemibold,
  BatteryIconDuoSemibold,
  BatteryIconFillSemibold,
  BatteryIconSemibold,
  Battery0IconDuoSemibold,
  Battery0IconFillSemibold,
  Battery0IconSemibold,
  Battery2IconDuoSemibold,
  Battery2IconFillSemibold,
  Battery2IconSemibold,
  Battery3IconDuoSemibold,
  Battery3IconFillSemibold,
  Battery3IconSemibold,
  Battery4IconDuoSemibold,
  Battery4IconFillSemibold,
  Battery4IconSemibold,
  BatteryBoltIconDuoSemibold,
  BatteryBoltIconFillSemibold,
  BatteryBoltIconSemibold,
  BatterySlashIconDuoSemibold,
  BatterySlashIconFillSemibold,
  BatterySlashIconSemibold,
  BedIconDuoSemibold,
  BedIconFillSemibold,
  BedIconSemibold,
  BedEmptyIconDuoSemibold,
  BedEmptyIconFillSemibold,
  BedEmptyIconSemibold,
  BellIconDuoSemibold,
  BellIconFillSemibold,
  BellIconSemibold,
  BellRingIconDuoSemibold,
  BellRingIconFillSemibold,
  BellRingIconSemibold,
  BellSlashIconDuoSemibold,
  BellSlashIconFillSemibold,
  BellSlashIconSemibold,
  BikingIconDuoSemibold,
  BikingIconFillSemibold,
  BikingIconSemibold,
  BirthdayCakeIconDuoSemibold,
  BirthdayCakeIconFillSemibold,
  BirthdayCakeIconSemibold,
  BlockQuoteIconDuoSemibold,
  BlockQuoteIconFillSemibold,
  BlockQuoteIconSemibold,
  BoldIconDuoSemibold,
  BoldIconFillSemibold,
  BoldIconSemibold,
  BoltIconDuoSemibold,
  BoltIconFillSemibold,
  BoltIconSemibold,
  BoltSlashIconDuoSemibold,
  BoltSlashIconFillSemibold,
  BoltSlashIconSemibold,
  BombIconDuoSemibold,
  BombIconFillSemibold,
  BombIconSemibold,
  BookIconDuoSemibold,
  BookIconFillSemibold,
  BookIconSemibold,
  BookOpenIconDuoSemibold,
  BookOpenIconFillSemibold,
  BookOpenIconSemibold,
  BookmarkIconDuoSemibold,
  BookmarkIconFillSemibold,
  BookmarkIconSemibold,
  BoxIconDuoSemibold,
  BoxIconFillSemibold,
  BoxIconSemibold,
  BriefcaseIconDuoSemibold,
  BriefcaseIconFillSemibold,
  BriefcaseIconSemibold,
  BugIconDuoSemibold,
  BugIconFillSemibold,
  BugIconSemibold,
  BugSlashIconDuoSemibold,
  BugSlashIconFillSemibold,
  BugSlashIconSemibold,
  BuildingIconDuoSemibold,
  BuildingIconFillSemibold,
  BuildingIconSemibold,
  BuildingsIconDuoSemibold,
  BuildingsIconFillSemibold,
  BuildingsIconSemibold,
  BurgerIconDuoSemibold,
  BurgerIconFillSemibold,
  BurgerIconSemibold,
  BusIconDuoSemibold,
  BusIconFillSemibold,
  BusIconSemibold,
} from "../../../icons/static/utility/b.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const BackwardVariants = {
  "duo-semibold": BackwardIconDuoSemibold,
  "fill-semibold": BackwardIconFillSemibold,
  "semibold": BackwardIconSemibold,
};

export const BackwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardVariants[variant as keyof typeof BackwardVariants]
      ?? BackwardVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardIcon instead. */
export { BackwardIcon as Backward };

const BackwardStepVariants = {
  "duo-semibold": BackwardStepIconDuoSemibold,
  "fill-semibold": BackwardStepIconFillSemibold,
  "semibold": BackwardStepIconSemibold,
};

export const BackwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardStepVariants[variant as keyof typeof BackwardStepVariants]
      ?? BackwardStepVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardStepIcon instead. */
export { BackwardStepIcon as BackwardStep };

const BagShoppingVariants = {
  "duo-semibold": BagShoppingIconDuoSemibold,
  "fill-semibold": BagShoppingIconFillSemibold,
  "semibold": BagShoppingIconSemibold,
};

export const BagShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagShoppingVariants[variant as keyof typeof BagShoppingVariants]
      ?? BagShoppingVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagShoppingIcon instead. */
export { BagShoppingIcon as BagShopping };

const BarsVariants = {
  "duo-semibold": BarsIconDuoSemibold,
  "fill-semibold": BarsIconFillSemibold,
  "semibold": BarsIconSemibold,
};

export const BarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarsVariants[variant as keyof typeof BarsVariants]
      ?? BarsVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarsIcon instead. */
export { BarsIcon as Bars };

const BatteryVariants = {
  "duo-semibold": BatteryIconDuoSemibold,
  "fill-semibold": BatteryIconFillSemibold,
  "semibold": BatteryIconSemibold,
};

export const BatteryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatteryVariants[variant as keyof typeof BatteryVariants]
      ?? BatteryVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatteryIcon instead. */
export { BatteryIcon as Battery };

const Battery0Variants = {
  "duo-semibold": Battery0IconDuoSemibold,
  "fill-semibold": Battery0IconFillSemibold,
  "semibold": Battery0IconSemibold,
};

export const Battery0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery0Variants[variant as keyof typeof Battery0Variants]
      ?? Battery0Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery0Icon instead. */
export { Battery0Icon as Battery0 };

const Battery2Variants = {
  "duo-semibold": Battery2IconDuoSemibold,
  "fill-semibold": Battery2IconFillSemibold,
  "semibold": Battery2IconSemibold,
};

export const Battery2Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery2Variants[variant as keyof typeof Battery2Variants]
      ?? Battery2Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery2Icon instead. */
export { Battery2Icon as Battery2 };

const Battery3Variants = {
  "duo-semibold": Battery3IconDuoSemibold,
  "fill-semibold": Battery3IconFillSemibold,
  "semibold": Battery3IconSemibold,
};

export const Battery3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery3Variants[variant as keyof typeof Battery3Variants]
      ?? Battery3Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery3Icon instead. */
export { Battery3Icon as Battery3 };

const Battery4Variants = {
  "duo-semibold": Battery4IconDuoSemibold,
  "fill-semibold": Battery4IconFillSemibold,
  "semibold": Battery4IconSemibold,
};

export const Battery4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery4Variants[variant as keyof typeof Battery4Variants]
      ?? Battery4Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery4Icon instead. */
export { Battery4Icon as Battery4 };

const BatteryBoltVariants = {
  "duo-semibold": BatteryBoltIconDuoSemibold,
  "fill-semibold": BatteryBoltIconFillSemibold,
  "semibold": BatteryBoltIconSemibold,
};

export const BatteryBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatteryBoltVariants[variant as keyof typeof BatteryBoltVariants]
      ?? BatteryBoltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatteryBoltIcon instead. */
export { BatteryBoltIcon as BatteryBolt };

const BatterySlashVariants = {
  "duo-semibold": BatterySlashIconDuoSemibold,
  "fill-semibold": BatterySlashIconFillSemibold,
  "semibold": BatterySlashIconSemibold,
};

export const BatterySlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatterySlashVariants[variant as keyof typeof BatterySlashVariants]
      ?? BatterySlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatterySlashIcon instead. */
export { BatterySlashIcon as BatterySlash };

const BedVariants = {
  "duo-semibold": BedIconDuoSemibold,
  "fill-semibold": BedIconFillSemibold,
  "semibold": BedIconSemibold,
};

export const BedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedVariants[variant as keyof typeof BedVariants]
      ?? BedVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedIcon instead. */
export { BedIcon as Bed };

const BedEmptyVariants = {
  "duo-semibold": BedEmptyIconDuoSemibold,
  "fill-semibold": BedEmptyIconFillSemibold,
  "semibold": BedEmptyIconSemibold,
};

export const BedEmptyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedEmptyVariants[variant as keyof typeof BedEmptyVariants]
      ?? BedEmptyVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedEmptyIcon instead. */
export { BedEmptyIcon as BedEmpty };

const BellVariants = {
  "duo-semibold": BellIconDuoSemibold,
  "fill-semibold": BellIconFillSemibold,
  "semibold": BellIconSemibold,
};

export const BellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellVariants[variant as keyof typeof BellVariants]
      ?? BellVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellIcon instead. */
export { BellIcon as Bell };

const BellRingVariants = {
  "duo-semibold": BellRingIconDuoSemibold,
  "fill-semibold": BellRingIconFillSemibold,
  "semibold": BellRingIconSemibold,
};

export const BellRingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellRingVariants[variant as keyof typeof BellRingVariants]
      ?? BellRingVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellRingIcon instead. */
export { BellRingIcon as BellRing };

const BellSlashVariants = {
  "duo-semibold": BellSlashIconDuoSemibold,
  "fill-semibold": BellSlashIconFillSemibold,
  "semibold": BellSlashIconSemibold,
};

export const BellSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellSlashVariants[variant as keyof typeof BellSlashVariants]
      ?? BellSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellSlashIcon instead. */
export { BellSlashIcon as BellSlash };

const BikingVariants = {
  "duo-semibold": BikingIconDuoSemibold,
  "fill-semibold": BikingIconFillSemibold,
  "semibold": BikingIconSemibold,
};

export const BikingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BikingVariants[variant as keyof typeof BikingVariants]
      ?? BikingVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BikingIcon instead. */
export { BikingIcon as Biking };

const BirthdayCakeVariants = {
  "duo-semibold": BirthdayCakeIconDuoSemibold,
  "fill-semibold": BirthdayCakeIconFillSemibold,
  "semibold": BirthdayCakeIconSemibold,
};

export const BirthdayCakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BirthdayCakeVariants[variant as keyof typeof BirthdayCakeVariants]
      ?? BirthdayCakeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BirthdayCakeIcon instead. */
export { BirthdayCakeIcon as BirthdayCake };

const BlockQuoteVariants = {
  "duo-semibold": BlockQuoteIconDuoSemibold,
  "fill-semibold": BlockQuoteIconFillSemibold,
  "semibold": BlockQuoteIconSemibold,
};

export const BlockQuoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BlockQuoteVariants[variant as keyof typeof BlockQuoteVariants]
      ?? BlockQuoteVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BlockQuoteIcon instead. */
export { BlockQuoteIcon as BlockQuote };

const BoldVariants = {
  "duo-semibold": BoldIconDuoSemibold,
  "fill-semibold": BoldIconFillSemibold,
  "semibold": BoldIconSemibold,
};

export const BoldIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoldVariants[variant as keyof typeof BoldVariants]
      ?? BoldVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoldIcon instead. */
export { BoldIcon as Bold };

const BoltVariants = {
  "duo-semibold": BoltIconDuoSemibold,
  "fill-semibold": BoltIconFillSemibold,
  "semibold": BoltIconSemibold,
};

export const BoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoltVariants[variant as keyof typeof BoltVariants]
      ?? BoltVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoltIcon instead. */
export { BoltIcon as Bolt };

const BoltSlashVariants = {
  "duo-semibold": BoltSlashIconDuoSemibold,
  "fill-semibold": BoltSlashIconFillSemibold,
  "semibold": BoltSlashIconSemibold,
};

export const BoltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoltSlashVariants[variant as keyof typeof BoltSlashVariants]
      ?? BoltSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoltSlashIcon instead. */
export { BoltSlashIcon as BoltSlash };

const BombVariants = {
  "duo-semibold": BombIconDuoSemibold,
  "fill-semibold": BombIconFillSemibold,
  "semibold": BombIconSemibold,
};

export const BombIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BombVariants[variant as keyof typeof BombVariants]
      ?? BombVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BombIcon instead. */
export { BombIcon as Bomb };

const BookVariants = {
  "duo-semibold": BookIconDuoSemibold,
  "fill-semibold": BookIconFillSemibold,
  "semibold": BookIconSemibold,
};

export const BookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookVariants[variant as keyof typeof BookVariants]
      ?? BookVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookIcon instead. */
export { BookIcon as Book };

const BookOpenVariants = {
  "duo-semibold": BookOpenIconDuoSemibold,
  "fill-semibold": BookOpenIconFillSemibold,
  "semibold": BookOpenIconSemibold,
};

export const BookOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookOpenVariants[variant as keyof typeof BookOpenVariants]
      ?? BookOpenVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookOpenIcon instead. */
export { BookOpenIcon as BookOpen };

const BookmarkVariants = {
  "duo-semibold": BookmarkIconDuoSemibold,
  "fill-semibold": BookmarkIconFillSemibold,
  "semibold": BookmarkIconSemibold,
};

export const BookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookmarkVariants[variant as keyof typeof BookmarkVariants]
      ?? BookmarkVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookmarkIcon instead. */
export { BookmarkIcon as Bookmark };

const BoxVariants = {
  "duo-semibold": BoxIconDuoSemibold,
  "fill-semibold": BoxIconFillSemibold,
  "semibold": BoxIconSemibold,
};

export const BoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxVariants[variant as keyof typeof BoxVariants]
      ?? BoxVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxIcon instead. */
export { BoxIcon as Box };

const BriefcaseVariants = {
  "duo-semibold": BriefcaseIconDuoSemibold,
  "fill-semibold": BriefcaseIconFillSemibold,
  "semibold": BriefcaseIconSemibold,
};

export const BriefcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BriefcaseVariants[variant as keyof typeof BriefcaseVariants]
      ?? BriefcaseVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BriefcaseIcon instead. */
export { BriefcaseIcon as Briefcase };

const BugVariants = {
  "duo-semibold": BugIconDuoSemibold,
  "fill-semibold": BugIconFillSemibold,
  "semibold": BugIconSemibold,
};

export const BugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BugVariants[variant as keyof typeof BugVariants]
      ?? BugVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BugIcon instead. */
export { BugIcon as Bug };

const BugSlashVariants = {
  "duo-semibold": BugSlashIconDuoSemibold,
  "fill-semibold": BugSlashIconFillSemibold,
  "semibold": BugSlashIconSemibold,
};

export const BugSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BugSlashVariants[variant as keyof typeof BugSlashVariants]
      ?? BugSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BugSlashIcon instead. */
export { BugSlashIcon as BugSlash };

const BuildingVariants = {
  "duo-semibold": BuildingIconDuoSemibold,
  "fill-semibold": BuildingIconFillSemibold,
  "semibold": BuildingIconSemibold,
};

export const BuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingVariants[variant as keyof typeof BuildingVariants]
      ?? BuildingVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingIcon instead. */
export { BuildingIcon as Building };

const BuildingsVariants = {
  "duo-semibold": BuildingsIconDuoSemibold,
  "fill-semibold": BuildingsIconFillSemibold,
  "semibold": BuildingsIconSemibold,
};

export const BuildingsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingsVariants[variant as keyof typeof BuildingsVariants]
      ?? BuildingsVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingsIcon instead. */
export { BuildingsIcon as Buildings };

const BurgerVariants = {
  "duo-semibold": BurgerIconDuoSemibold,
  "fill-semibold": BurgerIconFillSemibold,
  "semibold": BurgerIconSemibold,
};

export const BurgerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurgerVariants[variant as keyof typeof BurgerVariants]
      ?? BurgerVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurgerIcon instead. */
export { BurgerIcon as Burger };

const BusVariants = {
  "duo-semibold": BusIconDuoSemibold,
  "fill-semibold": BusIconFillSemibold,
  "semibold": BusIconSemibold,
};

export const BusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusVariants[variant as keyof typeof BusVariants]
      ?? BusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusIcon instead. */
export { BusIcon as Bus };
