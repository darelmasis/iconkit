import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  AcornIconSolid,
  AddIconSolid,
  AddressCardIconSolid,
  AdjustIconSolid,
  AlarmClockIconSolid,
  AlienIconSolid,
  AnchorIconSolid,
  AngleDownIconSolid,
  AngleLeftIconSolid,
  AngleRightIconSolid,
  AngleUpIconSolid,
  AppleAltIconSolid,
  ArchiveIconSolid,
  ArrowDownIconSolid,
  ArrowDownToLineIconSolid,
  ArrowDownWideShortIconSolid,
  ArrowFromBottomIconSolid,
  ArrowLeftIconSolid,
  ArrowLeftRotateIconSolid,
  ArrowRightIconSolid,
  ArrowRightArrowLeftIconSolid,
  ArrowRightFromBracketIconSolid,
  ArrowRightRotateIconSolid,
  ArrowRightToBracketIconSolid,
  ArrowUpIconSolid,
  ArrowUpFromBracketIconSolid,
  ArrowUpRightFromSquareIconSolid,
  ArrowUpWideShortIconSolid,
  ArrowsRotateIconSolid,
  AtIconSolid,
  AtomAltIconSolid,
  AutomobileIconSolid,
} from "../../../icons/static/vellum/a.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const AcornVariants = {
  "solid": AcornIconSolid,
};

export const AcornIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AcornVariants[variant as keyof typeof AcornVariants]
      ?? AcornVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AcornIcon instead. */
export { AcornIcon as Acorn };

const AddVariants = {
  "solid": AddIconSolid,
};

export const AddIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddVariants[variant as keyof typeof AddVariants]
      ?? AddVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddIcon instead. */
export { AddIcon as Add };

const AddressCardVariants = {
  "solid": AddressCardIconSolid,
};

export const AddressCardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddressCardVariants[variant as keyof typeof AddressCardVariants]
      ?? AddressCardVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddressCardIcon instead. */
export { AddressCardIcon as AddressCard };

const AdjustVariants = {
  "solid": AdjustIconSolid,
};

export const AdjustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AdjustVariants[variant as keyof typeof AdjustVariants]
      ?? AdjustVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AdjustIcon instead. */
export { AdjustIcon as Adjust };

const AlarmClockVariants = {
  "solid": AlarmClockIconSolid,
};

export const AlarmClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmClockVariants[variant as keyof typeof AlarmClockVariants]
      ?? AlarmClockVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmClockIcon instead. */
export { AlarmClockIcon as AlarmClock };

const AlienVariants = {
  "solid": AlienIconSolid,
};

export const AlienIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlienVariants[variant as keyof typeof AlienVariants]
      ?? AlienVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlienIcon instead. */
export { AlienIcon as Alien };

const AnchorVariants = {
  "solid": AnchorIconSolid,
};

export const AnchorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorVariants[variant as keyof typeof AnchorVariants]
      ?? AnchorVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorIcon instead. */
export { AnchorIcon as Anchor };

const AngleDownVariants = {
  "solid": AngleDownIconSolid,
};

export const AngleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDownVariants[variant as keyof typeof AngleDownVariants]
      ?? AngleDownVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDownIcon instead. */
export { AngleDownIcon as AngleDown };

const AngleLeftVariants = {
  "solid": AngleLeftIconSolid,
};

export const AngleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleLeftVariants[variant as keyof typeof AngleLeftVariants]
      ?? AngleLeftVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleLeftIcon instead. */
export { AngleLeftIcon as AngleLeft };

const AngleRightVariants = {
  "solid": AngleRightIconSolid,
};

export const AngleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleRightVariants[variant as keyof typeof AngleRightVariants]
      ?? AngleRightVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleRightIcon instead. */
export { AngleRightIcon as AngleRight };

const AngleUpVariants = {
  "solid": AngleUpIconSolid,
};

export const AngleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleUpVariants[variant as keyof typeof AngleUpVariants]
      ?? AngleUpVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleUpIcon instead. */
export { AngleUpIcon as AngleUp };

const AppleAltVariants = {
  "solid": AppleAltIconSolid,
};

export const AppleAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AppleAltVariants[variant as keyof typeof AppleAltVariants]
      ?? AppleAltVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AppleAltIcon instead. */
export { AppleAltIcon as AppleAlt };

const ArchiveVariants = {
  "solid": ArchiveIconSolid,
};

export const ArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArchiveVariants[variant as keyof typeof ArchiveVariants]
      ?? ArchiveVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArchiveIcon instead. */
export { ArchiveIcon as Archive };

const ArrowDownVariants = {
  "solid": ArrowDownIconSolid,
};

export const ArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownVariants[variant as keyof typeof ArrowDownVariants]
      ?? ArrowDownVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownIcon instead. */
export { ArrowDownIcon as ArrowDown };

const ArrowDownToLineVariants = {
  "solid": ArrowDownToLineIconSolid,
};

export const ArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToLineVariants[variant as keyof typeof ArrowDownToLineVariants]
      ?? ArrowDownToLineVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToLineIcon instead. */
export { ArrowDownToLineIcon as ArrowDownToLine };

const ArrowDownWideShortVariants = {
  "solid": ArrowDownWideShortIconSolid,
};

export const ArrowDownWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownWideShortVariants[variant as keyof typeof ArrowDownWideShortVariants]
      ?? ArrowDownWideShortVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownWideShortIcon instead. */
export { ArrowDownWideShortIcon as ArrowDownWideShort };

const ArrowFromBottomVariants = {
  "solid": ArrowFromBottomIconSolid,
};

export const ArrowFromBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowFromBottomVariants[variant as keyof typeof ArrowFromBottomVariants]
      ?? ArrowFromBottomVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowFromBottomIcon instead. */
export { ArrowFromBottomIcon as ArrowFromBottom };

const ArrowLeftVariants = {
  "solid": ArrowLeftIconSolid,
};

export const ArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftVariants[variant as keyof typeof ArrowLeftVariants]
      ?? ArrowLeftVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftIcon instead. */
export { ArrowLeftIcon as ArrowLeft };

const ArrowLeftRotateVariants = {
  "solid": ArrowLeftRotateIconSolid,
};

export const ArrowLeftRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftRotateVariants[variant as keyof typeof ArrowLeftRotateVariants]
      ?? ArrowLeftRotateVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftRotateIcon instead. */
export { ArrowLeftRotateIcon as ArrowLeftRotate };

const ArrowRightVariants = {
  "solid": ArrowRightIconSolid,
};

export const ArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightVariants[variant as keyof typeof ArrowRightVariants]
      ?? ArrowRightVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightIcon instead. */
export { ArrowRightIcon as ArrowRight };

const ArrowRightArrowLeftVariants = {
  "solid": ArrowRightArrowLeftIconSolid,
};

export const ArrowRightArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightArrowLeftVariants[variant as keyof typeof ArrowRightArrowLeftVariants]
      ?? ArrowRightArrowLeftVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightArrowLeftIcon instead. */
export { ArrowRightArrowLeftIcon as ArrowRightArrowLeft };

const ArrowRightFromBracketVariants = {
  "solid": ArrowRightFromBracketIconSolid,
};

export const ArrowRightFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightFromBracketVariants[variant as keyof typeof ArrowRightFromBracketVariants]
      ?? ArrowRightFromBracketVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightFromBracketIcon instead. */
export { ArrowRightFromBracketIcon as ArrowRightFromBracket };

const ArrowRightRotateVariants = {
  "solid": ArrowRightRotateIconSolid,
};

export const ArrowRightRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightRotateVariants[variant as keyof typeof ArrowRightRotateVariants]
      ?? ArrowRightRotateVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightRotateIcon instead. */
export { ArrowRightRotateIcon as ArrowRightRotate };

const ArrowRightToBracketVariants = {
  "solid": ArrowRightToBracketIconSolid,
};

export const ArrowRightToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToBracketVariants[variant as keyof typeof ArrowRightToBracketVariants]
      ?? ArrowRightToBracketVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToBracketIcon instead. */
export { ArrowRightToBracketIcon as ArrowRightToBracket };

const ArrowUpVariants = {
  "solid": ArrowUpIconSolid,
};

export const ArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpVariants[variant as keyof typeof ArrowUpVariants]
      ?? ArrowUpVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpIcon instead. */
export { ArrowUpIcon as ArrowUp };

const ArrowUpFromBracketVariants = {
  "solid": ArrowUpFromBracketIconSolid,
};

export const ArrowUpFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromBracketVariants[variant as keyof typeof ArrowUpFromBracketVariants]
      ?? ArrowUpFromBracketVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromBracketIcon instead. */
export { ArrowUpFromBracketIcon as ArrowUpFromBracket };

const ArrowUpRightFromSquareVariants = {
  "solid": ArrowUpRightFromSquareIconSolid,
};

export const ArrowUpRightFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpRightFromSquareVariants[variant as keyof typeof ArrowUpRightFromSquareVariants]
      ?? ArrowUpRightFromSquareVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpRightFromSquareIcon instead. */
export { ArrowUpRightFromSquareIcon as ArrowUpRightFromSquare };

const ArrowUpWideShortVariants = {
  "solid": ArrowUpWideShortIconSolid,
};

export const ArrowUpWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpWideShortVariants[variant as keyof typeof ArrowUpWideShortVariants]
      ?? ArrowUpWideShortVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpWideShortIcon instead. */
export { ArrowUpWideShortIcon as ArrowUpWideShort };

const ArrowsRotateVariants = {
  "solid": ArrowsRotateIconSolid,
};

export const ArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRotateVariants[variant as keyof typeof ArrowsRotateVariants]
      ?? ArrowsRotateVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRotateIcon instead. */
export { ArrowsRotateIcon as ArrowsRotate };

const AtVariants = {
  "solid": AtIconSolid,
};

export const AtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtVariants[variant as keyof typeof AtVariants]
      ?? AtVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtIcon instead. */
export { AtIcon as At };

const AtomAltVariants = {
  "solid": AtomAltIconSolid,
};

export const AtomAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtomAltVariants[variant as keyof typeof AtomAltVariants]
      ?? AtomAltVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtomAltIcon instead. */
export { AtomAltIcon as AtomAlt };

const AutomobileVariants = {
  "solid": AutomobileIconSolid,
};

export const AutomobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AutomobileVariants[variant as keyof typeof AutomobileVariants]
      ?? AutomobileVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AutomobileIcon instead. */
export { AutomobileIcon as Automobile };
