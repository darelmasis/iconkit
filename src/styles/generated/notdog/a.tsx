import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  AddIconDuoSolid,
  AddIconSolid,
  AddressCardIconDuoSolid,
  AddressCardIconSolid,
  AdjustIconDuoSolid,
  AdjustIconSolid,
  AlarmClockIconDuoSolid,
  AlarmClockIconSolid,
  AnchorIconDuoSolid,
  AnchorIconSolid,
  AngleDownIconDuoSolid,
  AngleDownIconSolid,
  AngleLeftIconDuoSolid,
  AngleLeftIconSolid,
  AngleRightIconDuoSolid,
  AngleRightIconSolid,
  AngleUpIconDuoSolid,
  AngleUpIconSolid,
  ArchiveIconDuoSolid,
  ArchiveIconSolid,
  ArrowDownIconDuoSolid,
  ArrowDownIconSolid,
  ArrowDownToBracketIconDuoSolid,
  ArrowDownToBracketIconSolid,
  ArrowDownToLineIconDuoSolid,
  ArrowDownToLineIconSolid,
  ArrowDownWideShortIconDuoSolid,
  ArrowDownWideShortIconSolid,
  ArrowFromBottomIconDuoSolid,
  ArrowFromBottomIconSolid,
  ArrowLeftIconDuoSolid,
  ArrowLeftIconSolid,
  ArrowLeftRotateIconDuoSolid,
  ArrowLeftRotateIconSolid,
  ArrowRightIconDuoSolid,
  ArrowRightIconSolid,
  ArrowRightArrowLeftIconDuoSolid,
  ArrowRightArrowLeftIconSolid,
  ArrowRightFromBracketIconDuoSolid,
  ArrowRightFromBracketIconSolid,
  ArrowRightRotateIconDuoSolid,
  ArrowRightRotateIconSolid,
  ArrowRightToBracketIconDuoSolid,
  ArrowRightToBracketIconSolid,
  ArrowUpIconDuoSolid,
  ArrowUpIconSolid,
  ArrowUpFromBracketIconDuoSolid,
  ArrowUpFromBracketIconSolid,
  ArrowUpRightFromSquareIconDuoSolid,
  ArrowUpRightFromSquareIconSolid,
  ArrowUpToBracketIconDuoSolid,
  ArrowUpToBracketIconSolid,
  ArrowUpWideShortIconDuoSolid,
  ArrowUpWideShortIconSolid,
  ArrowsRotateIconDuoSolid,
  ArrowsRotateIconSolid,
  AtIconDuoSolid,
  AtIconSolid,
  AutomobileIconDuoSolid,
  AutomobileIconSolid,
} from "../../../icons/static/notdog/a.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const AddVariants = {
  "duo-solid": AddIconDuoSolid,
  "solid": AddIconSolid,
};

export const AddIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddVariants[variant as keyof typeof AddVariants]
      ?? AddVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddIcon instead. */
export { AddIcon as Add };

const AddressCardVariants = {
  "duo-solid": AddressCardIconDuoSolid,
  "solid": AddressCardIconSolid,
};

export const AddressCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddressCardVariants[variant as keyof typeof AddressCardVariants]
      ?? AddressCardVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddressCardIcon instead. */
export { AddressCardIcon as AddressCard };

const AdjustVariants = {
  "duo-solid": AdjustIconDuoSolid,
  "solid": AdjustIconSolid,
};

export const AdjustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AdjustVariants[variant as keyof typeof AdjustVariants]
      ?? AdjustVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AdjustIcon instead. */
export { AdjustIcon as Adjust };

const AlarmClockVariants = {
  "duo-solid": AlarmClockIconDuoSolid,
  "solid": AlarmClockIconSolid,
};

export const AlarmClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmClockVariants[variant as keyof typeof AlarmClockVariants]
      ?? AlarmClockVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmClockIcon instead. */
export { AlarmClockIcon as AlarmClock };

const AnchorVariants = {
  "duo-solid": AnchorIconDuoSolid,
  "solid": AnchorIconSolid,
};

export const AnchorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorVariants[variant as keyof typeof AnchorVariants]
      ?? AnchorVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorIcon instead. */
export { AnchorIcon as Anchor };

const AngleDownVariants = {
  "duo-solid": AngleDownIconDuoSolid,
  "solid": AngleDownIconSolid,
};

export const AngleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDownVariants[variant as keyof typeof AngleDownVariants]
      ?? AngleDownVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDownIcon instead. */
export { AngleDownIcon as AngleDown };

const AngleLeftVariants = {
  "duo-solid": AngleLeftIconDuoSolid,
  "solid": AngleLeftIconSolid,
};

export const AngleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleLeftVariants[variant as keyof typeof AngleLeftVariants]
      ?? AngleLeftVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleLeftIcon instead. */
export { AngleLeftIcon as AngleLeft };

const AngleRightVariants = {
  "duo-solid": AngleRightIconDuoSolid,
  "solid": AngleRightIconSolid,
};

export const AngleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleRightVariants[variant as keyof typeof AngleRightVariants]
      ?? AngleRightVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleRightIcon instead. */
export { AngleRightIcon as AngleRight };

const AngleUpVariants = {
  "duo-solid": AngleUpIconDuoSolid,
  "solid": AngleUpIconSolid,
};

export const AngleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleUpVariants[variant as keyof typeof AngleUpVariants]
      ?? AngleUpVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleUpIcon instead. */
export { AngleUpIcon as AngleUp };

const ArchiveVariants = {
  "duo-solid": ArchiveIconDuoSolid,
  "solid": ArchiveIconSolid,
};

export const ArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArchiveVariants[variant as keyof typeof ArchiveVariants]
      ?? ArchiveVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArchiveIcon instead. */
export { ArchiveIcon as Archive };

const ArrowDownVariants = {
  "duo-solid": ArrowDownIconDuoSolid,
  "solid": ArrowDownIconSolid,
};

export const ArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownVariants[variant as keyof typeof ArrowDownVariants]
      ?? ArrowDownVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownIcon instead. */
export { ArrowDownIcon as ArrowDown };

const ArrowDownToBracketVariants = {
  "duo-solid": ArrowDownToBracketIconDuoSolid,
  "solid": ArrowDownToBracketIconSolid,
};

export const ArrowDownToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToBracketVariants[variant as keyof typeof ArrowDownToBracketVariants]
      ?? ArrowDownToBracketVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToBracketIcon instead. */
export { ArrowDownToBracketIcon as ArrowDownToBracket };

const ArrowDownToLineVariants = {
  "duo-solid": ArrowDownToLineIconDuoSolid,
  "solid": ArrowDownToLineIconSolid,
};

export const ArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToLineVariants[variant as keyof typeof ArrowDownToLineVariants]
      ?? ArrowDownToLineVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToLineIcon instead. */
export { ArrowDownToLineIcon as ArrowDownToLine };

const ArrowDownWideShortVariants = {
  "duo-solid": ArrowDownWideShortIconDuoSolid,
  "solid": ArrowDownWideShortIconSolid,
};

export const ArrowDownWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownWideShortVariants[variant as keyof typeof ArrowDownWideShortVariants]
      ?? ArrowDownWideShortVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownWideShortIcon instead. */
export { ArrowDownWideShortIcon as ArrowDownWideShort };

const ArrowFromBottomVariants = {
  "duo-solid": ArrowFromBottomIconDuoSolid,
  "solid": ArrowFromBottomIconSolid,
};

export const ArrowFromBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowFromBottomVariants[variant as keyof typeof ArrowFromBottomVariants]
      ?? ArrowFromBottomVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowFromBottomIcon instead. */
export { ArrowFromBottomIcon as ArrowFromBottom };

const ArrowLeftVariants = {
  "duo-solid": ArrowLeftIconDuoSolid,
  "solid": ArrowLeftIconSolid,
};

export const ArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftVariants[variant as keyof typeof ArrowLeftVariants]
      ?? ArrowLeftVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftIcon instead. */
export { ArrowLeftIcon as ArrowLeft };

const ArrowLeftRotateVariants = {
  "duo-solid": ArrowLeftRotateIconDuoSolid,
  "solid": ArrowLeftRotateIconSolid,
};

export const ArrowLeftRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftRotateVariants[variant as keyof typeof ArrowLeftRotateVariants]
      ?? ArrowLeftRotateVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftRotateIcon instead. */
export { ArrowLeftRotateIcon as ArrowLeftRotate };

const ArrowRightVariants = {
  "duo-solid": ArrowRightIconDuoSolid,
  "solid": ArrowRightIconSolid,
};

export const ArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightVariants[variant as keyof typeof ArrowRightVariants]
      ?? ArrowRightVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightIcon instead. */
export { ArrowRightIcon as ArrowRight };

const ArrowRightArrowLeftVariants = {
  "duo-solid": ArrowRightArrowLeftIconDuoSolid,
  "solid": ArrowRightArrowLeftIconSolid,
};

export const ArrowRightArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightArrowLeftVariants[variant as keyof typeof ArrowRightArrowLeftVariants]
      ?? ArrowRightArrowLeftVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightArrowLeftIcon instead. */
export { ArrowRightArrowLeftIcon as ArrowRightArrowLeft };

const ArrowRightFromBracketVariants = {
  "duo-solid": ArrowRightFromBracketIconDuoSolid,
  "solid": ArrowRightFromBracketIconSolid,
};

export const ArrowRightFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightFromBracketVariants[variant as keyof typeof ArrowRightFromBracketVariants]
      ?? ArrowRightFromBracketVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightFromBracketIcon instead. */
export { ArrowRightFromBracketIcon as ArrowRightFromBracket };

const ArrowRightRotateVariants = {
  "duo-solid": ArrowRightRotateIconDuoSolid,
  "solid": ArrowRightRotateIconSolid,
};

export const ArrowRightRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightRotateVariants[variant as keyof typeof ArrowRightRotateVariants]
      ?? ArrowRightRotateVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightRotateIcon instead. */
export { ArrowRightRotateIcon as ArrowRightRotate };

const ArrowRightToBracketVariants = {
  "duo-solid": ArrowRightToBracketIconDuoSolid,
  "solid": ArrowRightToBracketIconSolid,
};

export const ArrowRightToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToBracketVariants[variant as keyof typeof ArrowRightToBracketVariants]
      ?? ArrowRightToBracketVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToBracketIcon instead. */
export { ArrowRightToBracketIcon as ArrowRightToBracket };

const ArrowUpVariants = {
  "duo-solid": ArrowUpIconDuoSolid,
  "solid": ArrowUpIconSolid,
};

export const ArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpVariants[variant as keyof typeof ArrowUpVariants]
      ?? ArrowUpVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpIcon instead. */
export { ArrowUpIcon as ArrowUp };

const ArrowUpFromBracketVariants = {
  "duo-solid": ArrowUpFromBracketIconDuoSolid,
  "solid": ArrowUpFromBracketIconSolid,
};

export const ArrowUpFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromBracketVariants[variant as keyof typeof ArrowUpFromBracketVariants]
      ?? ArrowUpFromBracketVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromBracketIcon instead. */
export { ArrowUpFromBracketIcon as ArrowUpFromBracket };

const ArrowUpRightFromSquareVariants = {
  "duo-solid": ArrowUpRightFromSquareIconDuoSolid,
  "solid": ArrowUpRightFromSquareIconSolid,
};

export const ArrowUpRightFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpRightFromSquareVariants[variant as keyof typeof ArrowUpRightFromSquareVariants]
      ?? ArrowUpRightFromSquareVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpRightFromSquareIcon instead. */
export { ArrowUpRightFromSquareIcon as ArrowUpRightFromSquare };

const ArrowUpToBracketVariants = {
  "duo-solid": ArrowUpToBracketIconDuoSolid,
  "solid": ArrowUpToBracketIconSolid,
};

export const ArrowUpToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpToBracketVariants[variant as keyof typeof ArrowUpToBracketVariants]
      ?? ArrowUpToBracketVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpToBracketIcon instead. */
export { ArrowUpToBracketIcon as ArrowUpToBracket };

const ArrowUpWideShortVariants = {
  "duo-solid": ArrowUpWideShortIconDuoSolid,
  "solid": ArrowUpWideShortIconSolid,
};

export const ArrowUpWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpWideShortVariants[variant as keyof typeof ArrowUpWideShortVariants]
      ?? ArrowUpWideShortVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpWideShortIcon instead. */
export { ArrowUpWideShortIcon as ArrowUpWideShort };

const ArrowsRotateVariants = {
  "duo-solid": ArrowsRotateIconDuoSolid,
  "solid": ArrowsRotateIconSolid,
};

export const ArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRotateVariants[variant as keyof typeof ArrowsRotateVariants]
      ?? ArrowsRotateVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRotateIcon instead. */
export { ArrowsRotateIcon as ArrowsRotate };

const AtVariants = {
  "duo-solid": AtIconDuoSolid,
  "solid": AtIconSolid,
};

export const AtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtVariants[variant as keyof typeof AtVariants]
      ?? AtVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtIcon instead. */
export { AtIcon as At };

const AutomobileVariants = {
  "duo-solid": AutomobileIconDuoSolid,
  "solid": AutomobileIconSolid,
};

export const AutomobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AutomobileVariants[variant as keyof typeof AutomobileVariants]
      ?? AutomobileVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AutomobileIcon instead. */
export { AutomobileIcon as Automobile };
