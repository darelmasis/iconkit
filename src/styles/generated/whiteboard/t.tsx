import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TagIconSemibold,
  TelevisionIconSemibold,
  TextIconSemibold,
  ThumbTackIconSemibold,
  ThumbsDownIconSemibold,
  ThumbsUpIconSemibold,
  TicketIconSemibold,
  TrainIconSemibold,
  TrashIconSemibold,
  TrashSlashIconSemibold,
  TreeIconSemibold,
  TriangleIconSemibold,
  TrophyIconSemibold,
  TruckIconSemibold,
  TvRetroIconSemibold,
} from "../../../icons/static/whiteboard/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TagVariants = {
  "semibold": TagIconSemibold,
};

export const TagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TagVariants[variant as keyof typeof TagVariants]
      ?? TagVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TagIcon instead. */
export { TagIcon as Tag };

const TelevisionVariants = {
  "semibold": TelevisionIconSemibold,
};

export const TelevisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TelevisionVariants[variant as keyof typeof TelevisionVariants]
      ?? TelevisionVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TelevisionIcon instead. */
export { TelevisionIcon as Television };

const TextVariants = {
  "semibold": TextIconSemibold,
};

export const TextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TextVariants[variant as keyof typeof TextVariants]
      ?? TextVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TextIcon instead. */
export { TextIcon as Text };

const ThumbTackVariants = {
  "semibold": ThumbTackIconSemibold,
};

export const ThumbTackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbTackVariants[variant as keyof typeof ThumbTackVariants]
      ?? ThumbTackVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbTackIcon instead. */
export { ThumbTackIcon as ThumbTack };

const ThumbsDownVariants = {
  "semibold": ThumbsDownIconSemibold,
};

export const ThumbsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsDownVariants[variant as keyof typeof ThumbsDownVariants]
      ?? ThumbsDownVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsDownIcon instead. */
export { ThumbsDownIcon as ThumbsDown };

const ThumbsUpVariants = {
  "semibold": ThumbsUpIconSemibold,
};

export const ThumbsUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsUpVariants[variant as keyof typeof ThumbsUpVariants]
      ?? ThumbsUpVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsUpIcon instead. */
export { ThumbsUpIcon as ThumbsUp };

const TicketVariants = {
  "semibold": TicketIconSemibold,
};

export const TicketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketVariants[variant as keyof typeof TicketVariants]
      ?? TicketVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketIcon instead. */
export { TicketIcon as Ticket };

const TrainVariants = {
  "semibold": TrainIconSemibold,
};

export const TrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainVariants[variant as keyof typeof TrainVariants]
      ?? TrainVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainIcon instead. */
export { TrainIcon as Train };

const TrashVariants = {
  "semibold": TrashIconSemibold,
};

export const TrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashVariants[variant as keyof typeof TrashVariants]
      ?? TrashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashIcon instead. */
export { TrashIcon as Trash };

const TrashSlashVariants = {
  "semibold": TrashSlashIconSemibold,
};

export const TrashSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashSlashVariants[variant as keyof typeof TrashSlashVariants]
      ?? TrashSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashSlashIcon instead. */
export { TrashSlashIcon as TrashSlash };

const TreeVariants = {
  "semibold": TreeIconSemibold,
};

export const TreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeVariants[variant as keyof typeof TreeVariants]
      ?? TreeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeIcon instead. */
export { TreeIcon as Tree };

const TriangleVariants = {
  "semibold": TriangleIconSemibold,
};

export const TriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TriangleVariants[variant as keyof typeof TriangleVariants]
      ?? TriangleVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TriangleIcon instead. */
export { TriangleIcon as Triangle };

const TrophyVariants = {
  "semibold": TrophyIconSemibold,
};

export const TrophyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrophyVariants[variant as keyof typeof TrophyVariants]
      ?? TrophyVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrophyIcon instead. */
export { TrophyIcon as Trophy };

const TruckVariants = {
  "semibold": TruckIconSemibold,
};

export const TruckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckVariants[variant as keyof typeof TruckVariants]
      ?? TruckVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckIcon instead. */
export { TruckIcon as Truck };

const TvRetroVariants = {
  "semibold": TvRetroIconSemibold,
};

export const TvRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TvRetroVariants[variant as keyof typeof TvRetroVariants]
      ?? TvRetroVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TvRetroIcon instead. */
export { TvRetroIcon as TvRetro };
