import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  BackwardIconDuoRegular,
  BackwardIconPressDuoRegular,
  BackwardIconPressRegular,
  BackwardIconRegular,
  BackwardStepIconDuoRegular,
  BackwardStepIconPressDuoRegular,
  BackwardStepIconPressRegular,
  BackwardStepIconRegular,
  BagShoppingIconDuoRegular,
  BagShoppingIconPressDuoRegular,
  BagShoppingIconPressRegular,
  BagShoppingIconRegular,
  BarChartIconDuoRegular,
  BarChartIconPressDuoRegular,
  BarChartIconPressRegular,
  BarChartIconRegular,
  BarsIconDuoRegular,
  BarsIconPressDuoRegular,
  BarsIconPressRegular,
  BarsIconRegular,
  Battery0IconDuoRegular,
  Battery0IconPressDuoRegular,
  Battery0IconPressRegular,
  Battery0IconRegular,
  BatteryBoltIconDuoRegular,
  BatteryBoltIconPressDuoRegular,
  BatteryBoltIconPressRegular,
  BatteryBoltIconRegular,
  BedIconDuoRegular,
  BedIconPressDuoRegular,
  BedIconPressRegular,
  BedIconRegular,
  BellIconDuoRegular,
  BellIconPressDuoRegular,
  BellIconPressRegular,
  BellIconRegular,
  BikingIconDuoRegular,
  BikingIconPressDuoRegular,
  BikingIconPressRegular,
  BikingIconRegular,
  BirthdayCakeIconDuoRegular,
  BirthdayCakeIconPressDuoRegular,
  BirthdayCakeIconPressRegular,
  BirthdayCakeIconRegular,
  BoltIconDuoRegular,
  BoltIconPressDuoRegular,
  BoltIconPressRegular,
  BoltIconRegular,
  BombIconDuoRegular,
  BombIconPressDuoRegular,
  BombIconPressRegular,
  BombIconRegular,
  BookIconDuoRegular,
  BookIconPressDuoRegular,
  BookIconPressRegular,
  BookIconRegular,
  BookOpenIconDuoRegular,
  BookOpenIconPressDuoRegular,
  BookOpenIconPressRegular,
  BookOpenIconRegular,
  BookmarkIconDuoRegular,
  BookmarkIconPressDuoRegular,
  BookmarkIconPressRegular,
  BookmarkIconRegular,
  BoxIconDuoRegular,
  BoxIconPressDuoRegular,
  BoxIconPressRegular,
  BoxIconRegular,
  BriefcaseIconDuoRegular,
  BriefcaseIconPressDuoRegular,
  BriefcaseIconPressRegular,
  BriefcaseIconRegular,
  BugIconDuoRegular,
  BugIconPressDuoRegular,
  BugIconPressRegular,
  BugIconRegular,
  BuildingIconDuoRegular,
  BuildingIconPressDuoRegular,
  BuildingIconPressRegular,
  BuildingIconRegular,
  BusIconDuoRegular,
  BusIconPressDuoRegular,
  BusIconPressRegular,
  BusIconRegular,
} from "../../../icons/static/slab/b.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const BackwardVariants = {
  "duo-regular": BackwardIconDuoRegular,
  "press-duo-regular": BackwardIconPressDuoRegular,
  "press-regular": BackwardIconPressRegular,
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
  "press-duo-regular": BackwardStepIconPressDuoRegular,
  "press-regular": BackwardStepIconPressRegular,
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
  "press-duo-regular": BagShoppingIconPressDuoRegular,
  "press-regular": BagShoppingIconPressRegular,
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
  "press-duo-regular": BarChartIconPressDuoRegular,
  "press-regular": BarChartIconPressRegular,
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
  "press-duo-regular": BarsIconPressDuoRegular,
  "press-regular": BarsIconPressRegular,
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
  "press-duo-regular": Battery0IconPressDuoRegular,
  "press-regular": Battery0IconPressRegular,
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

const BatteryBoltVariants = {
  "duo-regular": BatteryBoltIconDuoRegular,
  "press-duo-regular": BatteryBoltIconPressDuoRegular,
  "press-regular": BatteryBoltIconPressRegular,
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
  "press-duo-regular": BedIconPressDuoRegular,
  "press-regular": BedIconPressRegular,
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
  "press-duo-regular": BellIconPressDuoRegular,
  "press-regular": BellIconPressRegular,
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
  "press-duo-regular": BikingIconPressDuoRegular,
  "press-regular": BikingIconPressRegular,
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
  "press-duo-regular": BirthdayCakeIconPressDuoRegular,
  "press-regular": BirthdayCakeIconPressRegular,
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

const BoltVariants = {
  "duo-regular": BoltIconDuoRegular,
  "press-duo-regular": BoltIconPressDuoRegular,
  "press-regular": BoltIconPressRegular,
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
  "press-duo-regular": BombIconPressDuoRegular,
  "press-regular": BombIconPressRegular,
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
  "press-duo-regular": BookIconPressDuoRegular,
  "press-regular": BookIconPressRegular,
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
  "press-duo-regular": BookOpenIconPressDuoRegular,
  "press-regular": BookOpenIconPressRegular,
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
  "press-duo-regular": BookmarkIconPressDuoRegular,
  "press-regular": BookmarkIconPressRegular,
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
  "press-duo-regular": BoxIconPressDuoRegular,
  "press-regular": BoxIconPressRegular,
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

const BriefcaseVariants = {
  "duo-regular": BriefcaseIconDuoRegular,
  "press-duo-regular": BriefcaseIconPressDuoRegular,
  "press-regular": BriefcaseIconPressRegular,
  "regular": BriefcaseIconRegular,
};

export const BriefcaseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BriefcaseVariants[variant as keyof typeof BriefcaseVariants]
      ?? BriefcaseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BriefcaseIcon instead. */
export { BriefcaseIcon as Briefcase };

const BugVariants = {
  "duo-regular": BugIconDuoRegular,
  "press-duo-regular": BugIconPressDuoRegular,
  "press-regular": BugIconPressRegular,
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
  "press-duo-regular": BuildingIconPressDuoRegular,
  "press-regular": BuildingIconPressRegular,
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
  "press-duo-regular": BusIconPressDuoRegular,
  "press-regular": BusIconPressRegular,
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
