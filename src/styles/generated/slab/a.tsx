import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  AddIconDuoRegular,
  AddIconPressDuoRegular,
  AddIconPressRegular,
  AddIconRegular,
  AddressCardIconDuoRegular,
  AddressCardIconPressDuoRegular,
  AddressCardIconPressRegular,
  AddressCardIconRegular,
  AdjustIconDuoRegular,
  AdjustIconPressDuoRegular,
  AdjustIconPressRegular,
  AdjustIconRegular,
  AlarmClockIconDuoRegular,
  AlarmClockIconPressDuoRegular,
  AlarmClockIconPressRegular,
  AlarmClockIconRegular,
  AnchorIconDuoRegular,
  AnchorIconPressDuoRegular,
  AnchorIconPressRegular,
  AnchorIconRegular,
  AngleDownIconDuoRegular,
  AngleDownIconPressDuoRegular,
  AngleDownIconPressRegular,
  AngleDownIconRegular,
  AngleLeftIconDuoRegular,
  AngleLeftIconPressDuoRegular,
  AngleLeftIconPressRegular,
  AngleLeftIconRegular,
  AngleRightIconDuoRegular,
  AngleRightIconPressDuoRegular,
  AngleRightIconPressRegular,
  AngleRightIconRegular,
  AngleUpIconDuoRegular,
  AngleUpIconPressDuoRegular,
  AngleUpIconPressRegular,
  AngleUpIconRegular,
  ArchiveIconDuoRegular,
  ArchiveIconPressDuoRegular,
  ArchiveIconPressRegular,
  ArchiveIconRegular,
  ArrowDownIconDuoRegular,
  ArrowDownIconPressDuoRegular,
  ArrowDownIconPressRegular,
  ArrowDownIconRegular,
  ArrowDownToLineIconDuoRegular,
  ArrowDownToLineIconPressDuoRegular,
  ArrowDownToLineIconPressRegular,
  ArrowDownToLineIconRegular,
  ArrowDownWideShortIconDuoRegular,
  ArrowDownWideShortIconPressDuoRegular,
  ArrowDownWideShortIconPressRegular,
  ArrowDownWideShortIconRegular,
  ArrowFromBottomIconDuoRegular,
  ArrowFromBottomIconPressDuoRegular,
  ArrowFromBottomIconPressRegular,
  ArrowFromBottomIconRegular,
  ArrowLeftIconDuoRegular,
  ArrowLeftIconPressDuoRegular,
  ArrowLeftIconPressRegular,
  ArrowLeftIconRegular,
  ArrowLeftRotateIconDuoRegular,
  ArrowLeftRotateIconPressDuoRegular,
  ArrowLeftRotateIconPressRegular,
  ArrowLeftRotateIconRegular,
  ArrowRightIconDuoRegular,
  ArrowRightIconPressDuoRegular,
  ArrowRightIconPressRegular,
  ArrowRightIconRegular,
  ArrowRightArrowLeftIconDuoRegular,
  ArrowRightArrowLeftIconPressDuoRegular,
  ArrowRightArrowLeftIconPressRegular,
  ArrowRightArrowLeftIconRegular,
  ArrowRightFromBracketIconDuoRegular,
  ArrowRightFromBracketIconPressDuoRegular,
  ArrowRightFromBracketIconPressRegular,
  ArrowRightFromBracketIconRegular,
  ArrowRightRotateIconDuoRegular,
  ArrowRightRotateIconPressDuoRegular,
  ArrowRightRotateIconPressRegular,
  ArrowRightRotateIconRegular,
  ArrowRightToBracketIconDuoRegular,
  ArrowRightToBracketIconPressDuoRegular,
  ArrowRightToBracketIconPressRegular,
  ArrowRightToBracketIconRegular,
  ArrowUpIconDuoRegular,
  ArrowUpIconPressDuoRegular,
  ArrowUpIconPressRegular,
  ArrowUpIconRegular,
  ArrowUpFromBracketIconDuoRegular,
  ArrowUpFromBracketIconPressDuoRegular,
  ArrowUpFromBracketIconPressRegular,
  ArrowUpFromBracketIconRegular,
  ArrowUpRightFromSquareIconDuoRegular,
  ArrowUpRightFromSquareIconPressDuoRegular,
  ArrowUpRightFromSquareIconPressRegular,
  ArrowUpRightFromSquareIconRegular,
  ArrowUpWideShortIconDuoRegular,
  ArrowUpWideShortIconPressDuoRegular,
  ArrowUpWideShortIconPressRegular,
  ArrowUpWideShortIconRegular,
  ArrowsRotateIconDuoRegular,
  ArrowsRotateIconPressDuoRegular,
  ArrowsRotateIconPressRegular,
  ArrowsRotateIconRegular,
  AtIconDuoRegular,
  AtIconPressDuoRegular,
  AtIconPressRegular,
  AtIconRegular,
  AutomobileIconDuoRegular,
  AutomobileIconPressDuoRegular,
  AutomobileIconPressRegular,
  AutomobileIconRegular,
} from "../../../icons/static/slab/a.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const AddVariants = {
  "duo-regular": AddIconDuoRegular,
  "press-duo-regular": AddIconPressDuoRegular,
  "press-regular": AddIconPressRegular,
  "regular": AddIconRegular,
};

export const AddIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddVariants[variant as keyof typeof AddVariants]
      ?? AddVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddIcon instead. */
export { AddIcon as Add };

const AddressCardVariants = {
  "duo-regular": AddressCardIconDuoRegular,
  "press-duo-regular": AddressCardIconPressDuoRegular,
  "press-regular": AddressCardIconPressRegular,
  "regular": AddressCardIconRegular,
};

export const AddressCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddressCardVariants[variant as keyof typeof AddressCardVariants]
      ?? AddressCardVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddressCardIcon instead. */
export { AddressCardIcon as AddressCard };

const AdjustVariants = {
  "duo-regular": AdjustIconDuoRegular,
  "press-duo-regular": AdjustIconPressDuoRegular,
  "press-regular": AdjustIconPressRegular,
  "regular": AdjustIconRegular,
};

export const AdjustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AdjustVariants[variant as keyof typeof AdjustVariants]
      ?? AdjustVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AdjustIcon instead. */
export { AdjustIcon as Adjust };

const AlarmClockVariants = {
  "duo-regular": AlarmClockIconDuoRegular,
  "press-duo-regular": AlarmClockIconPressDuoRegular,
  "press-regular": AlarmClockIconPressRegular,
  "regular": AlarmClockIconRegular,
};

export const AlarmClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmClockVariants[variant as keyof typeof AlarmClockVariants]
      ?? AlarmClockVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmClockIcon instead. */
export { AlarmClockIcon as AlarmClock };

const AnchorVariants = {
  "duo-regular": AnchorIconDuoRegular,
  "press-duo-regular": AnchorIconPressDuoRegular,
  "press-regular": AnchorIconPressRegular,
  "regular": AnchorIconRegular,
};

export const AnchorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorVariants[variant as keyof typeof AnchorVariants]
      ?? AnchorVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorIcon instead. */
export { AnchorIcon as Anchor };

const AngleDownVariants = {
  "duo-regular": AngleDownIconDuoRegular,
  "press-duo-regular": AngleDownIconPressDuoRegular,
  "press-regular": AngleDownIconPressRegular,
  "regular": AngleDownIconRegular,
};

export const AngleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDownVariants[variant as keyof typeof AngleDownVariants]
      ?? AngleDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDownIcon instead. */
export { AngleDownIcon as AngleDown };

const AngleLeftVariants = {
  "duo-regular": AngleLeftIconDuoRegular,
  "press-duo-regular": AngleLeftIconPressDuoRegular,
  "press-regular": AngleLeftIconPressRegular,
  "regular": AngleLeftIconRegular,
};

export const AngleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleLeftVariants[variant as keyof typeof AngleLeftVariants]
      ?? AngleLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleLeftIcon instead. */
export { AngleLeftIcon as AngleLeft };

const AngleRightVariants = {
  "duo-regular": AngleRightIconDuoRegular,
  "press-duo-regular": AngleRightIconPressDuoRegular,
  "press-regular": AngleRightIconPressRegular,
  "regular": AngleRightIconRegular,
};

export const AngleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleRightVariants[variant as keyof typeof AngleRightVariants]
      ?? AngleRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleRightIcon instead. */
export { AngleRightIcon as AngleRight };

const AngleUpVariants = {
  "duo-regular": AngleUpIconDuoRegular,
  "press-duo-regular": AngleUpIconPressDuoRegular,
  "press-regular": AngleUpIconPressRegular,
  "regular": AngleUpIconRegular,
};

export const AngleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleUpVariants[variant as keyof typeof AngleUpVariants]
      ?? AngleUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleUpIcon instead. */
export { AngleUpIcon as AngleUp };

const ArchiveVariants = {
  "duo-regular": ArchiveIconDuoRegular,
  "press-duo-regular": ArchiveIconPressDuoRegular,
  "press-regular": ArchiveIconPressRegular,
  "regular": ArchiveIconRegular,
};

export const ArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArchiveVariants[variant as keyof typeof ArchiveVariants]
      ?? ArchiveVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArchiveIcon instead. */
export { ArchiveIcon as Archive };

const ArrowDownVariants = {
  "duo-regular": ArrowDownIconDuoRegular,
  "press-duo-regular": ArrowDownIconPressDuoRegular,
  "press-regular": ArrowDownIconPressRegular,
  "regular": ArrowDownIconRegular,
};

export const ArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownVariants[variant as keyof typeof ArrowDownVariants]
      ?? ArrowDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownIcon instead. */
export { ArrowDownIcon as ArrowDown };

const ArrowDownToLineVariants = {
  "duo-regular": ArrowDownToLineIconDuoRegular,
  "press-duo-regular": ArrowDownToLineIconPressDuoRegular,
  "press-regular": ArrowDownToLineIconPressRegular,
  "regular": ArrowDownToLineIconRegular,
};

export const ArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToLineVariants[variant as keyof typeof ArrowDownToLineVariants]
      ?? ArrowDownToLineVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToLineIcon instead. */
export { ArrowDownToLineIcon as ArrowDownToLine };

const ArrowDownWideShortVariants = {
  "duo-regular": ArrowDownWideShortIconDuoRegular,
  "press-duo-regular": ArrowDownWideShortIconPressDuoRegular,
  "press-regular": ArrowDownWideShortIconPressRegular,
  "regular": ArrowDownWideShortIconRegular,
};

export const ArrowDownWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownWideShortVariants[variant as keyof typeof ArrowDownWideShortVariants]
      ?? ArrowDownWideShortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownWideShortIcon instead. */
export { ArrowDownWideShortIcon as ArrowDownWideShort };

const ArrowFromBottomVariants = {
  "duo-regular": ArrowFromBottomIconDuoRegular,
  "press-duo-regular": ArrowFromBottomIconPressDuoRegular,
  "press-regular": ArrowFromBottomIconPressRegular,
  "regular": ArrowFromBottomIconRegular,
};

export const ArrowFromBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowFromBottomVariants[variant as keyof typeof ArrowFromBottomVariants]
      ?? ArrowFromBottomVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowFromBottomIcon instead. */
export { ArrowFromBottomIcon as ArrowFromBottom };

const ArrowLeftVariants = {
  "duo-regular": ArrowLeftIconDuoRegular,
  "press-duo-regular": ArrowLeftIconPressDuoRegular,
  "press-regular": ArrowLeftIconPressRegular,
  "regular": ArrowLeftIconRegular,
};

export const ArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftVariants[variant as keyof typeof ArrowLeftVariants]
      ?? ArrowLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftIcon instead. */
export { ArrowLeftIcon as ArrowLeft };

const ArrowLeftRotateVariants = {
  "duo-regular": ArrowLeftRotateIconDuoRegular,
  "press-duo-regular": ArrowLeftRotateIconPressDuoRegular,
  "press-regular": ArrowLeftRotateIconPressRegular,
  "regular": ArrowLeftRotateIconRegular,
};

export const ArrowLeftRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftRotateVariants[variant as keyof typeof ArrowLeftRotateVariants]
      ?? ArrowLeftRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftRotateIcon instead. */
export { ArrowLeftRotateIcon as ArrowLeftRotate };

const ArrowRightVariants = {
  "duo-regular": ArrowRightIconDuoRegular,
  "press-duo-regular": ArrowRightIconPressDuoRegular,
  "press-regular": ArrowRightIconPressRegular,
  "regular": ArrowRightIconRegular,
};

export const ArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightVariants[variant as keyof typeof ArrowRightVariants]
      ?? ArrowRightVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightIcon instead. */
export { ArrowRightIcon as ArrowRight };

const ArrowRightArrowLeftVariants = {
  "duo-regular": ArrowRightArrowLeftIconDuoRegular,
  "press-duo-regular": ArrowRightArrowLeftIconPressDuoRegular,
  "press-regular": ArrowRightArrowLeftIconPressRegular,
  "regular": ArrowRightArrowLeftIconRegular,
};

export const ArrowRightArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightArrowLeftVariants[variant as keyof typeof ArrowRightArrowLeftVariants]
      ?? ArrowRightArrowLeftVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightArrowLeftIcon instead. */
export { ArrowRightArrowLeftIcon as ArrowRightArrowLeft };

const ArrowRightFromBracketVariants = {
  "duo-regular": ArrowRightFromBracketIconDuoRegular,
  "press-duo-regular": ArrowRightFromBracketIconPressDuoRegular,
  "press-regular": ArrowRightFromBracketIconPressRegular,
  "regular": ArrowRightFromBracketIconRegular,
};

export const ArrowRightFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightFromBracketVariants[variant as keyof typeof ArrowRightFromBracketVariants]
      ?? ArrowRightFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightFromBracketIcon instead. */
export { ArrowRightFromBracketIcon as ArrowRightFromBracket };

const ArrowRightRotateVariants = {
  "duo-regular": ArrowRightRotateIconDuoRegular,
  "press-duo-regular": ArrowRightRotateIconPressDuoRegular,
  "press-regular": ArrowRightRotateIconPressRegular,
  "regular": ArrowRightRotateIconRegular,
};

export const ArrowRightRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightRotateVariants[variant as keyof typeof ArrowRightRotateVariants]
      ?? ArrowRightRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightRotateIcon instead. */
export { ArrowRightRotateIcon as ArrowRightRotate };

const ArrowRightToBracketVariants = {
  "duo-regular": ArrowRightToBracketIconDuoRegular,
  "press-duo-regular": ArrowRightToBracketIconPressDuoRegular,
  "press-regular": ArrowRightToBracketIconPressRegular,
  "regular": ArrowRightToBracketIconRegular,
};

export const ArrowRightToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToBracketVariants[variant as keyof typeof ArrowRightToBracketVariants]
      ?? ArrowRightToBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToBracketIcon instead. */
export { ArrowRightToBracketIcon as ArrowRightToBracket };

const ArrowUpVariants = {
  "duo-regular": ArrowUpIconDuoRegular,
  "press-duo-regular": ArrowUpIconPressDuoRegular,
  "press-regular": ArrowUpIconPressRegular,
  "regular": ArrowUpIconRegular,
};

export const ArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpVariants[variant as keyof typeof ArrowUpVariants]
      ?? ArrowUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpIcon instead. */
export { ArrowUpIcon as ArrowUp };

const ArrowUpFromBracketVariants = {
  "duo-regular": ArrowUpFromBracketIconDuoRegular,
  "press-duo-regular": ArrowUpFromBracketIconPressDuoRegular,
  "press-regular": ArrowUpFromBracketIconPressRegular,
  "regular": ArrowUpFromBracketIconRegular,
};

export const ArrowUpFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromBracketVariants[variant as keyof typeof ArrowUpFromBracketVariants]
      ?? ArrowUpFromBracketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromBracketIcon instead. */
export { ArrowUpFromBracketIcon as ArrowUpFromBracket };

const ArrowUpRightFromSquareVariants = {
  "duo-regular": ArrowUpRightFromSquareIconDuoRegular,
  "press-duo-regular": ArrowUpRightFromSquareIconPressDuoRegular,
  "press-regular": ArrowUpRightFromSquareIconPressRegular,
  "regular": ArrowUpRightFromSquareIconRegular,
};

export const ArrowUpRightFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpRightFromSquareVariants[variant as keyof typeof ArrowUpRightFromSquareVariants]
      ?? ArrowUpRightFromSquareVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpRightFromSquareIcon instead. */
export { ArrowUpRightFromSquareIcon as ArrowUpRightFromSquare };

const ArrowUpWideShortVariants = {
  "duo-regular": ArrowUpWideShortIconDuoRegular,
  "press-duo-regular": ArrowUpWideShortIconPressDuoRegular,
  "press-regular": ArrowUpWideShortIconPressRegular,
  "regular": ArrowUpWideShortIconRegular,
};

export const ArrowUpWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpWideShortVariants[variant as keyof typeof ArrowUpWideShortVariants]
      ?? ArrowUpWideShortVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpWideShortIcon instead. */
export { ArrowUpWideShortIcon as ArrowUpWideShort };

const ArrowsRotateVariants = {
  "duo-regular": ArrowsRotateIconDuoRegular,
  "press-duo-regular": ArrowsRotateIconPressDuoRegular,
  "press-regular": ArrowsRotateIconPressRegular,
  "regular": ArrowsRotateIconRegular,
};

export const ArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRotateVariants[variant as keyof typeof ArrowsRotateVariants]
      ?? ArrowsRotateVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRotateIcon instead. */
export { ArrowsRotateIcon as ArrowsRotate };

const AtVariants = {
  "duo-regular": AtIconDuoRegular,
  "press-duo-regular": AtIconPressDuoRegular,
  "press-regular": AtIconPressRegular,
  "regular": AtIconRegular,
};

export const AtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtVariants[variant as keyof typeof AtVariants]
      ?? AtVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtIcon instead. */
export { AtIcon as At };

const AutomobileVariants = {
  "duo-regular": AutomobileIconDuoRegular,
  "press-duo-regular": AutomobileIconPressDuoRegular,
  "press-regular": AutomobileIconPressRegular,
  "regular": AutomobileIconRegular,
};

export const AutomobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AutomobileVariants[variant as keyof typeof AutomobileVariants]
      ?? AutomobileVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AutomobileIcon instead. */
export { AutomobileIcon as Automobile };
