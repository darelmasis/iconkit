import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  AddIconDuoRegular,
  AddIconFillRegular,
  AddIconRegular,
  AddressCardIconDuoRegular,
  AddressCardIconFillRegular,
  AddressCardIconRegular,
  AdjustIconDuoRegular,
  AdjustIconFillRegular,
  AdjustIconRegular,
  AlarmClockIconDuoRegular,
  AlarmClockIconFillRegular,
  AlarmClockIconRegular,
  AnchorIconDuoRegular,
  AnchorIconFillRegular,
  AnchorIconRegular,
  AngleDownIconDuoRegular,
  AngleDownIconFillRegular,
  AngleDownIconRegular,
  AngleLeftIconDuoRegular,
  AngleLeftIconFillRegular,
  AngleLeftIconRegular,
  AngleRightIconDuoRegular,
  AngleRightIconFillRegular,
  AngleRightIconRegular,
  AngleUpIconDuoRegular,
  AngleUpIconFillRegular,
  AngleUpIconRegular,
  ArchiveIconDuoRegular,
  ArchiveIconFillRegular,
  ArchiveIconRegular,
  ArrowDownIconDuoRegular,
  ArrowDownIconFillRegular,
  ArrowDownIconRegular,
  ArrowDownToLineIconDuoRegular,
  ArrowDownToLineIconFillRegular,
  ArrowDownToLineIconRegular,
  ArrowDownWideShortIconDuoRegular,
  ArrowDownWideShortIconFillRegular,
  ArrowDownWideShortIconRegular,
  ArrowFromBottomIconDuoRegular,
  ArrowFromBottomIconFillRegular,
  ArrowFromBottomIconRegular,
  ArrowLeftIconDuoRegular,
  ArrowLeftIconFillRegular,
  ArrowLeftIconRegular,
  ArrowLeftRotateIconDuoRegular,
  ArrowLeftRotateIconFillRegular,
  ArrowLeftRotateIconRegular,
  ArrowRightIconDuoRegular,
  ArrowRightIconFillRegular,
  ArrowRightIconRegular,
  ArrowRightArrowLeftIconDuoRegular,
  ArrowRightArrowLeftIconFillRegular,
  ArrowRightArrowLeftIconRegular,
  ArrowRightFromBracketIconDuoRegular,
  ArrowRightFromBracketIconFillRegular,
  ArrowRightFromBracketIconRegular,
  ArrowRightRotateIconDuoRegular,
  ArrowRightRotateIconFillRegular,
  ArrowRightRotateIconRegular,
  ArrowRightToBracketIconDuoRegular,
  ArrowRightToBracketIconFillRegular,
  ArrowRightToBracketIconRegular,
  ArrowUpIconDuoRegular,
  ArrowUpIconFillRegular,
  ArrowUpIconRegular,
  ArrowUpFromBracketIconDuoRegular,
  ArrowUpFromBracketIconFillRegular,
  ArrowUpFromBracketIconRegular,
  ArrowUpRightFromSquareIconDuoRegular,
  ArrowUpRightFromSquareIconFillRegular,
  ArrowUpRightFromSquareIconRegular,
  ArrowUpWideShortIconDuoRegular,
  ArrowUpWideShortIconFillRegular,
  ArrowUpWideShortIconRegular,
  ArrowsRotateIconDuoRegular,
  ArrowsRotateIconFillRegular,
  ArrowsRotateIconRegular,
  AtIconDuoRegular,
  AtIconFillRegular,
  AtIconRegular,
  AutomobileIconDuoRegular,
  AutomobileIconFillRegular,
  AutomobileIconRegular,
} from "../../../icons/static/jelly/a.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const AddVariants = {
  "duo-regular": AddIconDuoRegular,
  "fill-regular": AddIconFillRegular,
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
  "fill-regular": AddressCardIconFillRegular,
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
  "fill-regular": AdjustIconFillRegular,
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
  "fill-regular": AlarmClockIconFillRegular,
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
  "fill-regular": AnchorIconFillRegular,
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
  "fill-regular": AngleDownIconFillRegular,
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
  "fill-regular": AngleLeftIconFillRegular,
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
  "fill-regular": AngleRightIconFillRegular,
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
  "fill-regular": AngleUpIconFillRegular,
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
  "fill-regular": ArchiveIconFillRegular,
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
  "fill-regular": ArrowDownIconFillRegular,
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
  "fill-regular": ArrowDownToLineIconFillRegular,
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
  "fill-regular": ArrowDownWideShortIconFillRegular,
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
  "fill-regular": ArrowFromBottomIconFillRegular,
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
  "fill-regular": ArrowLeftIconFillRegular,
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
  "fill-regular": ArrowLeftRotateIconFillRegular,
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
  "fill-regular": ArrowRightIconFillRegular,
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
  "fill-regular": ArrowRightArrowLeftIconFillRegular,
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
  "fill-regular": ArrowRightFromBracketIconFillRegular,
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
  "fill-regular": ArrowRightRotateIconFillRegular,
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
  "fill-regular": ArrowRightToBracketIconFillRegular,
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
  "fill-regular": ArrowUpIconFillRegular,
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
  "fill-regular": ArrowUpFromBracketIconFillRegular,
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
  "fill-regular": ArrowUpRightFromSquareIconFillRegular,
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
  "fill-regular": ArrowUpWideShortIconFillRegular,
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
  "fill-regular": ArrowsRotateIconFillRegular,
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
  "fill-regular": AtIconFillRegular,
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
  "fill-regular": AutomobileIconFillRegular,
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
