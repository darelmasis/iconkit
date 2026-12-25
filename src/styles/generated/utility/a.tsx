import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  AddIconDuoSemibold,
  AddIconFillSemibold,
  AddIconSemibold,
  AdjustIconDuoSemibold,
  AdjustIconFillSemibold,
  AdjustIconSemibold,
  AirplayIconDuoSemibold,
  AirplayIconFillSemibold,
  AirplayIconSemibold,
  AlarmClockIconDuoSemibold,
  AlarmClockIconFillSemibold,
  AlarmClockIconSemibold,
  AnchorIconDuoSemibold,
  AnchorIconFillSemibold,
  AnchorIconSemibold,
  AngleDownIconDuoSemibold,
  AngleDownIconFillSemibold,
  AngleDownIconSemibold,
  AngleLeftIconDuoSemibold,
  AngleLeftIconFillSemibold,
  AngleLeftIconSemibold,
  AngleRightIconDuoSemibold,
  AngleRightIconFillSemibold,
  AngleRightIconSemibold,
  AngleUpIconDuoSemibold,
  AngleUpIconFillSemibold,
  AngleUpIconSemibold,
  ApertureIconDuoSemibold,
  ApertureIconFillSemibold,
  ApertureIconSemibold,
  ArchiveIconDuoSemibold,
  ArchiveIconFillSemibold,
  ArchiveIconSemibold,
  ArrowCircleDownIconDuoSemibold,
  ArrowCircleDownIconFillSemibold,
  ArrowCircleDownIconSemibold,
  ArrowCircleLeftIconDuoSemibold,
  ArrowCircleLeftIconFillSemibold,
  ArrowCircleLeftIconSemibold,
  ArrowCircleRightIconDuoSemibold,
  ArrowCircleRightIconFillSemibold,
  ArrowCircleRightIconSemibold,
  ArrowCircleUpIconDuoSemibold,
  ArrowCircleUpIconFillSemibold,
  ArrowCircleUpIconSemibold,
  ArrowDownIconDuoSemibold,
  ArrowDownIconFillSemibold,
  ArrowDownIconSemibold,
  ArrowDownToBracketIconDuoSemibold,
  ArrowDownToBracketIconFillSemibold,
  ArrowDownToBracketIconSemibold,
  ArrowDownToLineIconDuoSemibold,
  ArrowDownToLineIconFillSemibold,
  ArrowDownToLineIconSemibold,
  ArrowDownWideShortIconDuoSemibold,
  ArrowDownWideShortIconFillSemibold,
  ArrowDownWideShortIconSemibold,
  ArrowFromBottomIconDuoSemibold,
  ArrowFromBottomIconFillSemibold,
  ArrowFromBottomIconSemibold,
  ArrowFromLeftIconDuoSemibold,
  ArrowFromLeftIconFillSemibold,
  ArrowFromLeftIconSemibold,
  ArrowLeftIconDuoSemibold,
  ArrowLeftIconFillSemibold,
  ArrowLeftIconSemibold,
  ArrowLeftRotateIconDuoSemibold,
  ArrowLeftRotateIconFillSemibold,
  ArrowLeftRotateIconSemibold,
  ArrowPointerIconDuoSemibold,
  ArrowPointerIconFillSemibold,
  ArrowPointerIconSemibold,
  ArrowRightIconDuoSemibold,
  ArrowRightIconFillSemibold,
  ArrowRightIconSemibold,
  ArrowRightArrowLeftIconDuoSemibold,
  ArrowRightArrowLeftIconFillSemibold,
  ArrowRightArrowLeftIconSemibold,
  ArrowRightFromBracketIconDuoSemibold,
  ArrowRightFromBracketIconFillSemibold,
  ArrowRightFromBracketIconSemibold,
  ArrowRightRotateIconDuoSemibold,
  ArrowRightRotateIconFillSemibold,
  ArrowRightRotateIconSemibold,
  ArrowRightToBracketIconDuoSemibold,
  ArrowRightToBracketIconFillSemibold,
  ArrowRightToBracketIconSemibold,
  ArrowRightToLineIconDuoSemibold,
  ArrowRightToLineIconFillSemibold,
  ArrowRightToLineIconSemibold,
  ArrowRotateLeft10IconDuoSemibold,
  ArrowRotateLeft10IconFillSemibold,
  ArrowRotateLeft10IconSemibold,
  ArrowRotateRight10IconDuoSemibold,
  ArrowRotateRight10IconFillSemibold,
  ArrowRotateRight10IconSemibold,
  ArrowUpIconDuoSemibold,
  ArrowUpIconFillSemibold,
  ArrowUpIconSemibold,
  ArrowUpArrowDownIconDuoSemibold,
  ArrowUpArrowDownIconFillSemibold,
  ArrowUpArrowDownIconSemibold,
  ArrowUpFromBracketIconDuoSemibold,
  ArrowUpFromBracketIconFillSemibold,
  ArrowUpFromBracketIconSemibold,
  ArrowUpRightFromSquareIconDuoSemibold,
  ArrowUpRightFromSquareIconFillSemibold,
  ArrowUpRightFromSquareIconSemibold,
  ArrowUpWideShortIconDuoSemibold,
  ArrowUpWideShortIconFillSemibold,
  ArrowUpWideShortIconSemibold,
  ArrowsRotateIconDuoSemibold,
  ArrowsRotateIconFillSemibold,
  ArrowsRotateIconSemibold,
  AtIconDuoSemibold,
  AtIconFillSemibold,
  AtIconSemibold,
  AutomobileIconDuoSemibold,
  AutomobileIconFillSemibold,
  AutomobileIconSemibold,
} from "../../../icons/static/utility/a.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const AddVariants = {
  "duo-semibold": AddIconDuoSemibold,
  "fill-semibold": AddIconFillSemibold,
  "semibold": AddIconSemibold,
};

export const AddIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AddVariants[variant as keyof typeof AddVariants]
      ?? AddVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AddIcon instead. */
export { AddIcon as Add };

const AdjustVariants = {
  "duo-semibold": AdjustIconDuoSemibold,
  "fill-semibold": AdjustIconFillSemibold,
  "semibold": AdjustIconSemibold,
};

export const AdjustIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AdjustVariants[variant as keyof typeof AdjustVariants]
      ?? AdjustVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AdjustIcon instead. */
export { AdjustIcon as Adjust };

const AirplayVariants = {
  "duo-semibold": AirplayIconDuoSemibold,
  "fill-semibold": AirplayIconFillSemibold,
  "semibold": AirplayIconSemibold,
};

export const AirplayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AirplayVariants[variant as keyof typeof AirplayVariants]
      ?? AirplayVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AirplayIcon instead. */
export { AirplayIcon as Airplay };

const AlarmClockVariants = {
  "duo-semibold": AlarmClockIconDuoSemibold,
  "fill-semibold": AlarmClockIconFillSemibold,
  "semibold": AlarmClockIconSemibold,
};

export const AlarmClockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AlarmClockVariants[variant as keyof typeof AlarmClockVariants]
      ?? AlarmClockVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AlarmClockIcon instead. */
export { AlarmClockIcon as AlarmClock };

const AnchorVariants = {
  "duo-semibold": AnchorIconDuoSemibold,
  "fill-semibold": AnchorIconFillSemibold,
  "semibold": AnchorIconSemibold,
};

export const AnchorIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AnchorVariants[variant as keyof typeof AnchorVariants]
      ?? AnchorVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AnchorIcon instead. */
export { AnchorIcon as Anchor };

const AngleDownVariants = {
  "duo-semibold": AngleDownIconDuoSemibold,
  "fill-semibold": AngleDownIconFillSemibold,
  "semibold": AngleDownIconSemibold,
};

export const AngleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleDownVariants[variant as keyof typeof AngleDownVariants]
      ?? AngleDownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleDownIcon instead. */
export { AngleDownIcon as AngleDown };

const AngleLeftVariants = {
  "duo-semibold": AngleLeftIconDuoSemibold,
  "fill-semibold": AngleLeftIconFillSemibold,
  "semibold": AngleLeftIconSemibold,
};

export const AngleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleLeftVariants[variant as keyof typeof AngleLeftVariants]
      ?? AngleLeftVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleLeftIcon instead. */
export { AngleLeftIcon as AngleLeft };

const AngleRightVariants = {
  "duo-semibold": AngleRightIconDuoSemibold,
  "fill-semibold": AngleRightIconFillSemibold,
  "semibold": AngleRightIconSemibold,
};

export const AngleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleRightVariants[variant as keyof typeof AngleRightVariants]
      ?? AngleRightVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleRightIcon instead. */
export { AngleRightIcon as AngleRight };

const AngleUpVariants = {
  "duo-semibold": AngleUpIconDuoSemibold,
  "fill-semibold": AngleUpIconFillSemibold,
  "semibold": AngleUpIconSemibold,
};

export const AngleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AngleUpVariants[variant as keyof typeof AngleUpVariants]
      ?? AngleUpVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AngleUpIcon instead. */
export { AngleUpIcon as AngleUp };

const ApertureVariants = {
  "duo-semibold": ApertureIconDuoSemibold,
  "fill-semibold": ApertureIconFillSemibold,
  "semibold": ApertureIconSemibold,
};

export const ApertureIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ApertureVariants[variant as keyof typeof ApertureVariants]
      ?? ApertureVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ApertureIcon instead. */
export { ApertureIcon as Aperture };

const ArchiveVariants = {
  "duo-semibold": ArchiveIconDuoSemibold,
  "fill-semibold": ArchiveIconFillSemibold,
  "semibold": ArchiveIconSemibold,
};

export const ArchiveIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArchiveVariants[variant as keyof typeof ArchiveVariants]
      ?? ArchiveVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArchiveIcon instead. */
export { ArchiveIcon as Archive };

const ArrowCircleDownVariants = {
  "duo-semibold": ArrowCircleDownIconDuoSemibold,
  "fill-semibold": ArrowCircleDownIconFillSemibold,
  "semibold": ArrowCircleDownIconSemibold,
};

export const ArrowCircleDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowCircleDownVariants[variant as keyof typeof ArrowCircleDownVariants]
      ?? ArrowCircleDownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowCircleDownIcon instead. */
export { ArrowCircleDownIcon as ArrowCircleDown };

const ArrowCircleLeftVariants = {
  "duo-semibold": ArrowCircleLeftIconDuoSemibold,
  "fill-semibold": ArrowCircleLeftIconFillSemibold,
  "semibold": ArrowCircleLeftIconSemibold,
};

export const ArrowCircleLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowCircleLeftVariants[variant as keyof typeof ArrowCircleLeftVariants]
      ?? ArrowCircleLeftVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowCircleLeftIcon instead. */
export { ArrowCircleLeftIcon as ArrowCircleLeft };

const ArrowCircleRightVariants = {
  "duo-semibold": ArrowCircleRightIconDuoSemibold,
  "fill-semibold": ArrowCircleRightIconFillSemibold,
  "semibold": ArrowCircleRightIconSemibold,
};

export const ArrowCircleRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowCircleRightVariants[variant as keyof typeof ArrowCircleRightVariants]
      ?? ArrowCircleRightVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowCircleRightIcon instead. */
export { ArrowCircleRightIcon as ArrowCircleRight };

const ArrowCircleUpVariants = {
  "duo-semibold": ArrowCircleUpIconDuoSemibold,
  "fill-semibold": ArrowCircleUpIconFillSemibold,
  "semibold": ArrowCircleUpIconSemibold,
};

export const ArrowCircleUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowCircleUpVariants[variant as keyof typeof ArrowCircleUpVariants]
      ?? ArrowCircleUpVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowCircleUpIcon instead. */
export { ArrowCircleUpIcon as ArrowCircleUp };

const ArrowDownVariants = {
  "duo-semibold": ArrowDownIconDuoSemibold,
  "fill-semibold": ArrowDownIconFillSemibold,
  "semibold": ArrowDownIconSemibold,
};

export const ArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownVariants[variant as keyof typeof ArrowDownVariants]
      ?? ArrowDownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownIcon instead. */
export { ArrowDownIcon as ArrowDown };

const ArrowDownToBracketVariants = {
  "duo-semibold": ArrowDownToBracketIconDuoSemibold,
  "fill-semibold": ArrowDownToBracketIconFillSemibold,
  "semibold": ArrowDownToBracketIconSemibold,
};

export const ArrowDownToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToBracketVariants[variant as keyof typeof ArrowDownToBracketVariants]
      ?? ArrowDownToBracketVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToBracketIcon instead. */
export { ArrowDownToBracketIcon as ArrowDownToBracket };

const ArrowDownToLineVariants = {
  "duo-semibold": ArrowDownToLineIconDuoSemibold,
  "fill-semibold": ArrowDownToLineIconFillSemibold,
  "semibold": ArrowDownToLineIconSemibold,
};

export const ArrowDownToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownToLineVariants[variant as keyof typeof ArrowDownToLineVariants]
      ?? ArrowDownToLineVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownToLineIcon instead. */
export { ArrowDownToLineIcon as ArrowDownToLine };

const ArrowDownWideShortVariants = {
  "duo-semibold": ArrowDownWideShortIconDuoSemibold,
  "fill-semibold": ArrowDownWideShortIconFillSemibold,
  "semibold": ArrowDownWideShortIconSemibold,
};

export const ArrowDownWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowDownWideShortVariants[variant as keyof typeof ArrowDownWideShortVariants]
      ?? ArrowDownWideShortVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowDownWideShortIcon instead. */
export { ArrowDownWideShortIcon as ArrowDownWideShort };

const ArrowFromBottomVariants = {
  "duo-semibold": ArrowFromBottomIconDuoSemibold,
  "fill-semibold": ArrowFromBottomIconFillSemibold,
  "semibold": ArrowFromBottomIconSemibold,
};

export const ArrowFromBottomIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowFromBottomVariants[variant as keyof typeof ArrowFromBottomVariants]
      ?? ArrowFromBottomVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowFromBottomIcon instead. */
export { ArrowFromBottomIcon as ArrowFromBottom };

const ArrowFromLeftVariants = {
  "duo-semibold": ArrowFromLeftIconDuoSemibold,
  "fill-semibold": ArrowFromLeftIconFillSemibold,
  "semibold": ArrowFromLeftIconSemibold,
};

export const ArrowFromLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowFromLeftVariants[variant as keyof typeof ArrowFromLeftVariants]
      ?? ArrowFromLeftVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowFromLeftIcon instead. */
export { ArrowFromLeftIcon as ArrowFromLeft };

const ArrowLeftVariants = {
  "duo-semibold": ArrowLeftIconDuoSemibold,
  "fill-semibold": ArrowLeftIconFillSemibold,
  "semibold": ArrowLeftIconSemibold,
};

export const ArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftVariants[variant as keyof typeof ArrowLeftVariants]
      ?? ArrowLeftVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftIcon instead. */
export { ArrowLeftIcon as ArrowLeft };

const ArrowLeftRotateVariants = {
  "duo-semibold": ArrowLeftRotateIconDuoSemibold,
  "fill-semibold": ArrowLeftRotateIconFillSemibold,
  "semibold": ArrowLeftRotateIconSemibold,
};

export const ArrowLeftRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowLeftRotateVariants[variant as keyof typeof ArrowLeftRotateVariants]
      ?? ArrowLeftRotateVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowLeftRotateIcon instead. */
export { ArrowLeftRotateIcon as ArrowLeftRotate };

const ArrowPointerVariants = {
  "duo-semibold": ArrowPointerIconDuoSemibold,
  "fill-semibold": ArrowPointerIconFillSemibold,
  "semibold": ArrowPointerIconSemibold,
};

export const ArrowPointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowPointerVariants[variant as keyof typeof ArrowPointerVariants]
      ?? ArrowPointerVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowPointerIcon instead. */
export { ArrowPointerIcon as ArrowPointer };

const ArrowRightVariants = {
  "duo-semibold": ArrowRightIconDuoSemibold,
  "fill-semibold": ArrowRightIconFillSemibold,
  "semibold": ArrowRightIconSemibold,
};

export const ArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightVariants[variant as keyof typeof ArrowRightVariants]
      ?? ArrowRightVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightIcon instead. */
export { ArrowRightIcon as ArrowRight };

const ArrowRightArrowLeftVariants = {
  "duo-semibold": ArrowRightArrowLeftIconDuoSemibold,
  "fill-semibold": ArrowRightArrowLeftIconFillSemibold,
  "semibold": ArrowRightArrowLeftIconSemibold,
};

export const ArrowRightArrowLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightArrowLeftVariants[variant as keyof typeof ArrowRightArrowLeftVariants]
      ?? ArrowRightArrowLeftVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightArrowLeftIcon instead. */
export { ArrowRightArrowLeftIcon as ArrowRightArrowLeft };

const ArrowRightFromBracketVariants = {
  "duo-semibold": ArrowRightFromBracketIconDuoSemibold,
  "fill-semibold": ArrowRightFromBracketIconFillSemibold,
  "semibold": ArrowRightFromBracketIconSemibold,
};

export const ArrowRightFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightFromBracketVariants[variant as keyof typeof ArrowRightFromBracketVariants]
      ?? ArrowRightFromBracketVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightFromBracketIcon instead. */
export { ArrowRightFromBracketIcon as ArrowRightFromBracket };

const ArrowRightRotateVariants = {
  "duo-semibold": ArrowRightRotateIconDuoSemibold,
  "fill-semibold": ArrowRightRotateIconFillSemibold,
  "semibold": ArrowRightRotateIconSemibold,
};

export const ArrowRightRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightRotateVariants[variant as keyof typeof ArrowRightRotateVariants]
      ?? ArrowRightRotateVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightRotateIcon instead. */
export { ArrowRightRotateIcon as ArrowRightRotate };

const ArrowRightToBracketVariants = {
  "duo-semibold": ArrowRightToBracketIconDuoSemibold,
  "fill-semibold": ArrowRightToBracketIconFillSemibold,
  "semibold": ArrowRightToBracketIconSemibold,
};

export const ArrowRightToBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToBracketVariants[variant as keyof typeof ArrowRightToBracketVariants]
      ?? ArrowRightToBracketVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToBracketIcon instead. */
export { ArrowRightToBracketIcon as ArrowRightToBracket };

const ArrowRightToLineVariants = {
  "duo-semibold": ArrowRightToLineIconDuoSemibold,
  "fill-semibold": ArrowRightToLineIconFillSemibold,
  "semibold": ArrowRightToLineIconSemibold,
};

export const ArrowRightToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRightToLineVariants[variant as keyof typeof ArrowRightToLineVariants]
      ?? ArrowRightToLineVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRightToLineIcon instead. */
export { ArrowRightToLineIcon as ArrowRightToLine };

const ArrowRotateLeft10Variants = {
  "duo-semibold": ArrowRotateLeft10IconDuoSemibold,
  "fill-semibold": ArrowRotateLeft10IconFillSemibold,
  "semibold": ArrowRotateLeft10IconSemibold,
};

export const ArrowRotateLeft10Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRotateLeft10Variants[variant as keyof typeof ArrowRotateLeft10Variants]
      ?? ArrowRotateLeft10Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRotateLeft10Icon instead. */
export { ArrowRotateLeft10Icon as ArrowRotateLeft10 };

const ArrowRotateRight10Variants = {
  "duo-semibold": ArrowRotateRight10IconDuoSemibold,
  "fill-semibold": ArrowRotateRight10IconFillSemibold,
  "semibold": ArrowRotateRight10IconSemibold,
};

export const ArrowRotateRight10Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowRotateRight10Variants[variant as keyof typeof ArrowRotateRight10Variants]
      ?? ArrowRotateRight10Variants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowRotateRight10Icon instead. */
export { ArrowRotateRight10Icon as ArrowRotateRight10 };

const ArrowUpVariants = {
  "duo-semibold": ArrowUpIconDuoSemibold,
  "fill-semibold": ArrowUpIconFillSemibold,
  "semibold": ArrowUpIconSemibold,
};

export const ArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpVariants[variant as keyof typeof ArrowUpVariants]
      ?? ArrowUpVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpIcon instead. */
export { ArrowUpIcon as ArrowUp };

const ArrowUpArrowDownVariants = {
  "duo-semibold": ArrowUpArrowDownIconDuoSemibold,
  "fill-semibold": ArrowUpArrowDownIconFillSemibold,
  "semibold": ArrowUpArrowDownIconSemibold,
};

export const ArrowUpArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpArrowDownVariants[variant as keyof typeof ArrowUpArrowDownVariants]
      ?? ArrowUpArrowDownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpArrowDownIcon instead. */
export { ArrowUpArrowDownIcon as ArrowUpArrowDown };

const ArrowUpFromBracketVariants = {
  "duo-semibold": ArrowUpFromBracketIconDuoSemibold,
  "fill-semibold": ArrowUpFromBracketIconFillSemibold,
  "semibold": ArrowUpFromBracketIconSemibold,
};

export const ArrowUpFromBracketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpFromBracketVariants[variant as keyof typeof ArrowUpFromBracketVariants]
      ?? ArrowUpFromBracketVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpFromBracketIcon instead. */
export { ArrowUpFromBracketIcon as ArrowUpFromBracket };

const ArrowUpRightFromSquareVariants = {
  "duo-semibold": ArrowUpRightFromSquareIconDuoSemibold,
  "fill-semibold": ArrowUpRightFromSquareIconFillSemibold,
  "semibold": ArrowUpRightFromSquareIconSemibold,
};

export const ArrowUpRightFromSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpRightFromSquareVariants[variant as keyof typeof ArrowUpRightFromSquareVariants]
      ?? ArrowUpRightFromSquareVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpRightFromSquareIcon instead. */
export { ArrowUpRightFromSquareIcon as ArrowUpRightFromSquare };

const ArrowUpWideShortVariants = {
  "duo-semibold": ArrowUpWideShortIconDuoSemibold,
  "fill-semibold": ArrowUpWideShortIconFillSemibold,
  "semibold": ArrowUpWideShortIconSemibold,
};

export const ArrowUpWideShortIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowUpWideShortVariants[variant as keyof typeof ArrowUpWideShortVariants]
      ?? ArrowUpWideShortVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowUpWideShortIcon instead. */
export { ArrowUpWideShortIcon as ArrowUpWideShort };

const ArrowsRotateVariants = {
  "duo-semibold": ArrowsRotateIconDuoSemibold,
  "fill-semibold": ArrowsRotateIconFillSemibold,
  "semibold": ArrowsRotateIconSemibold,
};

export const ArrowsRotateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ArrowsRotateVariants[variant as keyof typeof ArrowsRotateVariants]
      ?? ArrowsRotateVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ArrowsRotateIcon instead. */
export { ArrowsRotateIcon as ArrowsRotate };

const AtVariants = {
  "duo-semibold": AtIconDuoSemibold,
  "fill-semibold": AtIconFillSemibold,
  "semibold": AtIconSemibold,
};

export const AtIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AtVariants[variant as keyof typeof AtVariants]
      ?? AtVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AtIcon instead. */
export { AtIcon as At };

const AutomobileVariants = {
  "duo-semibold": AutomobileIconDuoSemibold,
  "fill-semibold": AutomobileIconFillSemibold,
  "semibold": AutomobileIconSemibold,
};

export const AutomobileIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = AutomobileVariants[variant as keyof typeof AutomobileVariants]
      ?? AutomobileVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use AutomobileIcon instead. */
export { AutomobileIcon as Automobile };
