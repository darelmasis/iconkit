import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  BackwardIconDuoSolid,
  BackwardIconSolid,
  BackwardStepIconDuoSolid,
  BackwardStepIconSolid,
  BagShoppingIconDuoSolid,
  BagShoppingIconSolid,
  BanIconDuoSolid,
  BanIconSolid,
  BarChartIconDuoSolid,
  BarChartIconSolid,
  BarsIconDuoSolid,
  BarsIconSolid,
  Battery0IconDuoSolid,
  Battery0IconSolid,
  BatteryBoltIconDuoSolid,
  BatteryBoltIconSolid,
  BedIconDuoSolid,
  BedIconSolid,
  BellIconDuoSolid,
  BellIconSolid,
  BikingIconDuoSolid,
  BikingIconSolid,
  BirthdayCakeIconDuoSolid,
  BirthdayCakeIconSolid,
  BoltIconDuoSolid,
  BoltIconSolid,
  BombIconDuoSolid,
  BombIconSolid,
  BookIconDuoSolid,
  BookIconSolid,
  BookOpenIconDuoSolid,
  BookOpenIconSolid,
  BookmarkIconDuoSolid,
  BookmarkIconSolid,
  BoxIconDuoSolid,
  BoxIconSolid,
  BugIconDuoSolid,
  BugIconSolid,
  BuildingIconDuoSolid,
  BuildingIconSolid,
  BurgerIconDuoSolid,
  BurgerIconSolid,
  BusIconDuoSolid,
  BusIconSolid,
} from "../../../icons/static/notdog/b.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const BackwardVariants = {
  "duo-solid": BackwardIconDuoSolid,
  "solid": BackwardIconSolid,
};

export const BackwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardVariants[variant as keyof typeof BackwardVariants]
      ?? BackwardVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardIcon instead. */
export { BackwardIcon as Backward };

const BackwardStepVariants = {
  "duo-solid": BackwardStepIconDuoSolid,
  "solid": BackwardStepIconSolid,
};

export const BackwardStepIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BackwardStepVariants[variant as keyof typeof BackwardStepVariants]
      ?? BackwardStepVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BackwardStepIcon instead. */
export { BackwardStepIcon as BackwardStep };

const BagShoppingVariants = {
  "duo-solid": BagShoppingIconDuoSolid,
  "solid": BagShoppingIconSolid,
};

export const BagShoppingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BagShoppingVariants[variant as keyof typeof BagShoppingVariants]
      ?? BagShoppingVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BagShoppingIcon instead. */
export { BagShoppingIcon as BagShopping };

const BanVariants = {
  "duo-solid": BanIconDuoSolid,
  "solid": BanIconSolid,
};

export const BanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BanVariants[variant as keyof typeof BanVariants]
      ?? BanVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BanIcon instead. */
export { BanIcon as Ban };

const BarChartVariants = {
  "duo-solid": BarChartIconDuoSolid,
  "solid": BarChartIconSolid,
};

export const BarChartIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarChartVariants[variant as keyof typeof BarChartVariants]
      ?? BarChartVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarChartIcon instead. */
export { BarChartIcon as BarChart };

const BarsVariants = {
  "duo-solid": BarsIconDuoSolid,
  "solid": BarsIconSolid,
};

export const BarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BarsVariants[variant as keyof typeof BarsVariants]
      ?? BarsVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BarsIcon instead. */
export { BarsIcon as Bars };

const Battery0Variants = {
  "duo-solid": Battery0IconDuoSolid,
  "solid": Battery0IconSolid,
};

export const Battery0Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = Battery0Variants[variant as keyof typeof Battery0Variants]
      ?? Battery0Variants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use Battery0Icon instead. */
export { Battery0Icon as Battery0 };

const BatteryBoltVariants = {
  "duo-solid": BatteryBoltIconDuoSolid,
  "solid": BatteryBoltIconSolid,
};

export const BatteryBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BatteryBoltVariants[variant as keyof typeof BatteryBoltVariants]
      ?? BatteryBoltVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BatteryBoltIcon instead. */
export { BatteryBoltIcon as BatteryBolt };

const BedVariants = {
  "duo-solid": BedIconDuoSolid,
  "solid": BedIconSolid,
};

export const BedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BedVariants[variant as keyof typeof BedVariants]
      ?? BedVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BedIcon instead. */
export { BedIcon as Bed };

const BellVariants = {
  "duo-solid": BellIconDuoSolid,
  "solid": BellIconSolid,
};

export const BellIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BellVariants[variant as keyof typeof BellVariants]
      ?? BellVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BellIcon instead. */
export { BellIcon as Bell };

const BikingVariants = {
  "duo-solid": BikingIconDuoSolid,
  "solid": BikingIconSolid,
};

export const BikingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BikingVariants[variant as keyof typeof BikingVariants]
      ?? BikingVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BikingIcon instead. */
export { BikingIcon as Biking };

const BirthdayCakeVariants = {
  "duo-solid": BirthdayCakeIconDuoSolid,
  "solid": BirthdayCakeIconSolid,
};

export const BirthdayCakeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BirthdayCakeVariants[variant as keyof typeof BirthdayCakeVariants]
      ?? BirthdayCakeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BirthdayCakeIcon instead. */
export { BirthdayCakeIcon as BirthdayCake };

const BoltVariants = {
  "duo-solid": BoltIconDuoSolid,
  "solid": BoltIconSolid,
};

export const BoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoltVariants[variant as keyof typeof BoltVariants]
      ?? BoltVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoltIcon instead. */
export { BoltIcon as Bolt };

const BombVariants = {
  "duo-solid": BombIconDuoSolid,
  "solid": BombIconSolid,
};

export const BombIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BombVariants[variant as keyof typeof BombVariants]
      ?? BombVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BombIcon instead. */
export { BombIcon as Bomb };

const BookVariants = {
  "duo-solid": BookIconDuoSolid,
  "solid": BookIconSolid,
};

export const BookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookVariants[variant as keyof typeof BookVariants]
      ?? BookVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookIcon instead. */
export { BookIcon as Book };

const BookOpenVariants = {
  "duo-solid": BookOpenIconDuoSolid,
  "solid": BookOpenIconSolid,
};

export const BookOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookOpenVariants[variant as keyof typeof BookOpenVariants]
      ?? BookOpenVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookOpenIcon instead. */
export { BookOpenIcon as BookOpen };

const BookmarkVariants = {
  "duo-solid": BookmarkIconDuoSolid,
  "solid": BookmarkIconSolid,
};

export const BookmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BookmarkVariants[variant as keyof typeof BookmarkVariants]
      ?? BookmarkVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BookmarkIcon instead. */
export { BookmarkIcon as Bookmark };

const BoxVariants = {
  "duo-solid": BoxIconDuoSolid,
  "solid": BoxIconSolid,
};

export const BoxIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BoxVariants[variant as keyof typeof BoxVariants]
      ?? BoxVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BoxIcon instead. */
export { BoxIcon as Box };

const BugVariants = {
  "duo-solid": BugIconDuoSolid,
  "solid": BugIconSolid,
};

export const BugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BugVariants[variant as keyof typeof BugVariants]
      ?? BugVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BugIcon instead. */
export { BugIcon as Bug };

const BuildingVariants = {
  "duo-solid": BuildingIconDuoSolid,
  "solid": BuildingIconSolid,
};

export const BuildingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BuildingVariants[variant as keyof typeof BuildingVariants]
      ?? BuildingVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BuildingIcon instead. */
export { BuildingIcon as Building };

const BurgerVariants = {
  "duo-solid": BurgerIconDuoSolid,
  "solid": BurgerIconSolid,
};

export const BurgerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BurgerVariants[variant as keyof typeof BurgerVariants]
      ?? BurgerVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BurgerIcon instead. */
export { BurgerIcon as Burger };

const BusVariants = {
  "duo-solid": BusIconDuoSolid,
  "solid": BusIconSolid,
};

export const BusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = BusVariants[variant as keyof typeof BusVariants]
      ?? BusVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use BusIcon instead. */
export { BusIcon as Bus };
