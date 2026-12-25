import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TIconDuoSolid,
  TIconSolid,
  TagIconDuoSolid,
  TagIconSolid,
  TelevisionIconDuoSolid,
  TelevisionIconSolid,
  ThumbTackIconDuoSolid,
  ThumbTackIconSolid,
  ThumbsDownIconDuoSolid,
  ThumbsDownIconSolid,
  ThumbsUpIconDuoSolid,
  ThumbsUpIconSolid,
  TicketIconDuoSolid,
  TicketIconSolid,
  TrainIconDuoSolid,
  TrainIconSolid,
  TrashIconDuoSolid,
  TrashIconSolid,
  TreeIconDuoSolid,
  TreeIconSolid,
  TriangleIconDuoSolid,
  TriangleIconSolid,
  TrophyIconDuoSolid,
  TrophyIconSolid,
  TruckIconDuoSolid,
  TruckIconSolid,
} from "../../../icons/static/notdog/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TVariants = {
  "duo-solid": TIconDuoSolid,
  "solid": TIconSolid,
};

export const TIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TVariants[variant as keyof typeof TVariants]
      ?? TVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TIcon instead. */
export { TIcon as T };

const TagVariants = {
  "duo-solid": TagIconDuoSolid,
  "solid": TagIconSolid,
};

export const TagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TagVariants[variant as keyof typeof TagVariants]
      ?? TagVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TagIcon instead. */
export { TagIcon as Tag };

const TelevisionVariants = {
  "duo-solid": TelevisionIconDuoSolid,
  "solid": TelevisionIconSolid,
};

export const TelevisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TelevisionVariants[variant as keyof typeof TelevisionVariants]
      ?? TelevisionVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TelevisionIcon instead. */
export { TelevisionIcon as Television };

const ThumbTackVariants = {
  "duo-solid": ThumbTackIconDuoSolid,
  "solid": ThumbTackIconSolid,
};

export const ThumbTackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbTackVariants[variant as keyof typeof ThumbTackVariants]
      ?? ThumbTackVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbTackIcon instead. */
export { ThumbTackIcon as ThumbTack };

const ThumbsDownVariants = {
  "duo-solid": ThumbsDownIconDuoSolid,
  "solid": ThumbsDownIconSolid,
};

export const ThumbsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsDownVariants[variant as keyof typeof ThumbsDownVariants]
      ?? ThumbsDownVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsDownIcon instead. */
export { ThumbsDownIcon as ThumbsDown };

const ThumbsUpVariants = {
  "duo-solid": ThumbsUpIconDuoSolid,
  "solid": ThumbsUpIconSolid,
};

export const ThumbsUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsUpVariants[variant as keyof typeof ThumbsUpVariants]
      ?? ThumbsUpVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsUpIcon instead. */
export { ThumbsUpIcon as ThumbsUp };

const TicketVariants = {
  "duo-solid": TicketIconDuoSolid,
  "solid": TicketIconSolid,
};

export const TicketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketVariants[variant as keyof typeof TicketVariants]
      ?? TicketVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketIcon instead. */
export { TicketIcon as Ticket };

const TrainVariants = {
  "duo-solid": TrainIconDuoSolid,
  "solid": TrainIconSolid,
};

export const TrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainVariants[variant as keyof typeof TrainVariants]
      ?? TrainVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainIcon instead. */
export { TrainIcon as Train };

const TrashVariants = {
  "duo-solid": TrashIconDuoSolid,
  "solid": TrashIconSolid,
};

export const TrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashVariants[variant as keyof typeof TrashVariants]
      ?? TrashVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashIcon instead. */
export { TrashIcon as Trash };

const TreeVariants = {
  "duo-solid": TreeIconDuoSolid,
  "solid": TreeIconSolid,
};

export const TreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeVariants[variant as keyof typeof TreeVariants]
      ?? TreeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeIcon instead. */
export { TreeIcon as Tree };

const TriangleVariants = {
  "duo-solid": TriangleIconDuoSolid,
  "solid": TriangleIconSolid,
};

export const TriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TriangleVariants[variant as keyof typeof TriangleVariants]
      ?? TriangleVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TriangleIcon instead. */
export { TriangleIcon as Triangle };

const TrophyVariants = {
  "duo-solid": TrophyIconDuoSolid,
  "solid": TrophyIconSolid,
};

export const TrophyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrophyVariants[variant as keyof typeof TrophyVariants]
      ?? TrophyVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrophyIcon instead. */
export { TrophyIcon as Trophy };

const TruckVariants = {
  "duo-solid": TruckIconDuoSolid,
  "solid": TruckIconSolid,
};

export const TruckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckVariants[variant as keyof typeof TruckVariants]
      ?? TruckVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckIcon instead. */
export { TruckIcon as Truck };
