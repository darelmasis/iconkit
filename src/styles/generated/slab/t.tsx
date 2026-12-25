import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TagIconDuoRegular,
  TagIconPressDuoRegular,
  TagIconPressRegular,
  TagIconRegular,
  TelevisionIconDuoRegular,
  TelevisionIconPressDuoRegular,
  TelevisionIconPressRegular,
  TelevisionIconRegular,
  ThumbTackIconDuoRegular,
  ThumbTackIconPressDuoRegular,
  ThumbTackIconPressRegular,
  ThumbTackIconRegular,
  ThumbsDownIconDuoRegular,
  ThumbsDownIconPressDuoRegular,
  ThumbsDownIconPressRegular,
  ThumbsDownIconRegular,
  ThumbsUpIconDuoRegular,
  ThumbsUpIconPressDuoRegular,
  ThumbsUpIconPressRegular,
  ThumbsUpIconRegular,
  TicketIconDuoRegular,
  TicketIconPressDuoRegular,
  TicketIconPressRegular,
  TicketIconRegular,
  TrainIconDuoRegular,
  TrainIconPressDuoRegular,
  TrainIconPressRegular,
  TrainIconRegular,
  TrashIconDuoRegular,
  TrashIconPressDuoRegular,
  TrashIconPressRegular,
  TrashIconRegular,
  TreeIconDuoRegular,
  TreeIconPressDuoRegular,
  TreeIconPressRegular,
  TreeIconRegular,
  TriangleIconDuoRegular,
  TriangleIconPressDuoRegular,
  TriangleIconPressRegular,
  TriangleIconRegular,
  TrophyIconDuoRegular,
  TrophyIconPressDuoRegular,
  TrophyIconPressRegular,
  TrophyIconRegular,
  TruckIconDuoRegular,
  TruckIconPressDuoRegular,
  TruckIconPressRegular,
  TruckIconRegular,
} from "../../../icons/static/slab/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TagVariants = {
  "duo-regular": TagIconDuoRegular,
  "press-duo-regular": TagIconPressDuoRegular,
  "press-regular": TagIconPressRegular,
  "regular": TagIconRegular,
};

export const TagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TagVariants[variant as keyof typeof TagVariants]
      ?? TagVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TagIcon instead. */
export { TagIcon as Tag };

const TelevisionVariants = {
  "duo-regular": TelevisionIconDuoRegular,
  "press-duo-regular": TelevisionIconPressDuoRegular,
  "press-regular": TelevisionIconPressRegular,
  "regular": TelevisionIconRegular,
};

export const TelevisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TelevisionVariants[variant as keyof typeof TelevisionVariants]
      ?? TelevisionVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TelevisionIcon instead. */
export { TelevisionIcon as Television };

const ThumbTackVariants = {
  "duo-regular": ThumbTackIconDuoRegular,
  "press-duo-regular": ThumbTackIconPressDuoRegular,
  "press-regular": ThumbTackIconPressRegular,
  "regular": ThumbTackIconRegular,
};

export const ThumbTackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbTackVariants[variant as keyof typeof ThumbTackVariants]
      ?? ThumbTackVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbTackIcon instead. */
export { ThumbTackIcon as ThumbTack };

const ThumbsDownVariants = {
  "duo-regular": ThumbsDownIconDuoRegular,
  "press-duo-regular": ThumbsDownIconPressDuoRegular,
  "press-regular": ThumbsDownIconPressRegular,
  "regular": ThumbsDownIconRegular,
};

export const ThumbsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsDownVariants[variant as keyof typeof ThumbsDownVariants]
      ?? ThumbsDownVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsDownIcon instead. */
export { ThumbsDownIcon as ThumbsDown };

const ThumbsUpVariants = {
  "duo-regular": ThumbsUpIconDuoRegular,
  "press-duo-regular": ThumbsUpIconPressDuoRegular,
  "press-regular": ThumbsUpIconPressRegular,
  "regular": ThumbsUpIconRegular,
};

export const ThumbsUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsUpVariants[variant as keyof typeof ThumbsUpVariants]
      ?? ThumbsUpVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsUpIcon instead. */
export { ThumbsUpIcon as ThumbsUp };

const TicketVariants = {
  "duo-regular": TicketIconDuoRegular,
  "press-duo-regular": TicketIconPressDuoRegular,
  "press-regular": TicketIconPressRegular,
  "regular": TicketIconRegular,
};

export const TicketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketVariants[variant as keyof typeof TicketVariants]
      ?? TicketVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketIcon instead. */
export { TicketIcon as Ticket };

const TrainVariants = {
  "duo-regular": TrainIconDuoRegular,
  "press-duo-regular": TrainIconPressDuoRegular,
  "press-regular": TrainIconPressRegular,
  "regular": TrainIconRegular,
};

export const TrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainVariants[variant as keyof typeof TrainVariants]
      ?? TrainVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainIcon instead. */
export { TrainIcon as Train };

const TrashVariants = {
  "duo-regular": TrashIconDuoRegular,
  "press-duo-regular": TrashIconPressDuoRegular,
  "press-regular": TrashIconPressRegular,
  "regular": TrashIconRegular,
};

export const TrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashVariants[variant as keyof typeof TrashVariants]
      ?? TrashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashIcon instead. */
export { TrashIcon as Trash };

const TreeVariants = {
  "duo-regular": TreeIconDuoRegular,
  "press-duo-regular": TreeIconPressDuoRegular,
  "press-regular": TreeIconPressRegular,
  "regular": TreeIconRegular,
};

export const TreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeVariants[variant as keyof typeof TreeVariants]
      ?? TreeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeIcon instead. */
export { TreeIcon as Tree };

const TriangleVariants = {
  "duo-regular": TriangleIconDuoRegular,
  "press-duo-regular": TriangleIconPressDuoRegular,
  "press-regular": TriangleIconPressRegular,
  "regular": TriangleIconRegular,
};

export const TriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TriangleVariants[variant as keyof typeof TriangleVariants]
      ?? TriangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TriangleIcon instead. */
export { TriangleIcon as Triangle };

const TrophyVariants = {
  "duo-regular": TrophyIconDuoRegular,
  "press-duo-regular": TrophyIconPressDuoRegular,
  "press-regular": TrophyIconPressRegular,
  "regular": TrophyIconRegular,
};

export const TrophyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrophyVariants[variant as keyof typeof TrophyVariants]
      ?? TrophyVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrophyIcon instead. */
export { TrophyIcon as Trophy };

const TruckVariants = {
  "duo-regular": TruckIconDuoRegular,
  "press-duo-regular": TruckIconPressDuoRegular,
  "press-regular": TruckIconPressRegular,
  "regular": TruckIconRegular,
};

export const TruckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckVariants[variant as keyof typeof TruckVariants]
      ?? TruckVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckIcon instead. */
export { TruckIcon as Truck };
