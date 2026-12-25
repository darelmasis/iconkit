import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TagIconDuoSemibold,
  TagIconFillSemibold,
  TagIconSemibold,
  TelevisionIconDuoSemibold,
  TelevisionIconFillSemibold,
  TelevisionIconSemibold,
  TextIconDuoSemibold,
  TextIconFillSemibold,
  TextIconSemibold,
  ThumbTackIconDuoSemibold,
  ThumbTackIconFillSemibold,
  ThumbTackIconSemibold,
  ThumbsDownIconDuoSemibold,
  ThumbsDownIconFillSemibold,
  ThumbsDownIconSemibold,
  ThumbsUpIconDuoSemibold,
  ThumbsUpIconFillSemibold,
  ThumbsUpIconSemibold,
  TicketIconDuoSemibold,
  TicketIconFillSemibold,
  TicketIconSemibold,
  TrainIconDuoSemibold,
  TrainIconFillSemibold,
  TrainIconSemibold,
  TrashIconDuoSemibold,
  TrashIconFillSemibold,
  TrashIconSemibold,
  TrashSlashIconDuoSemibold,
  TrashSlashIconFillSemibold,
  TrashSlashIconSemibold,
  TreeIconDuoSemibold,
  TreeIconFillSemibold,
  TreeIconSemibold,
  TriangleIconDuoSemibold,
  TriangleIconFillSemibold,
  TriangleIconSemibold,
  TrophyIconDuoSemibold,
  TrophyIconFillSemibold,
  TrophyIconSemibold,
  TruckIconDuoSemibold,
  TruckIconFillSemibold,
  TruckIconSemibold,
  TvRetroIconDuoSemibold,
  TvRetroIconFillSemibold,
  TvRetroIconSemibold,
} from "../../../icons/static/utility/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TagVariants = {
  "duo-semibold": TagIconDuoSemibold,
  "fill-semibold": TagIconFillSemibold,
  "semibold": TagIconSemibold,
};

export const TagIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TagVariants[variant as keyof typeof TagVariants]
      ?? TagVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TagIcon instead. */
export { TagIcon as Tag };

const TelevisionVariants = {
  "duo-semibold": TelevisionIconDuoSemibold,
  "fill-semibold": TelevisionIconFillSemibold,
  "semibold": TelevisionIconSemibold,
};

export const TelevisionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TelevisionVariants[variant as keyof typeof TelevisionVariants]
      ?? TelevisionVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TelevisionIcon instead. */
export { TelevisionIcon as Television };

const TextVariants = {
  "duo-semibold": TextIconDuoSemibold,
  "fill-semibold": TextIconFillSemibold,
  "semibold": TextIconSemibold,
};

export const TextIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TextVariants[variant as keyof typeof TextVariants]
      ?? TextVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TextIcon instead. */
export { TextIcon as Text };

const ThumbTackVariants = {
  "duo-semibold": ThumbTackIconDuoSemibold,
  "fill-semibold": ThumbTackIconFillSemibold,
  "semibold": ThumbTackIconSemibold,
};

export const ThumbTackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbTackVariants[variant as keyof typeof ThumbTackVariants]
      ?? ThumbTackVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbTackIcon instead. */
export { ThumbTackIcon as ThumbTack };

const ThumbsDownVariants = {
  "duo-semibold": ThumbsDownIconDuoSemibold,
  "fill-semibold": ThumbsDownIconFillSemibold,
  "semibold": ThumbsDownIconSemibold,
};

export const ThumbsDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsDownVariants[variant as keyof typeof ThumbsDownVariants]
      ?? ThumbsDownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsDownIcon instead. */
export { ThumbsDownIcon as ThumbsDown };

const ThumbsUpVariants = {
  "duo-semibold": ThumbsUpIconDuoSemibold,
  "fill-semibold": ThumbsUpIconFillSemibold,
  "semibold": ThumbsUpIconSemibold,
};

export const ThumbsUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ThumbsUpVariants[variant as keyof typeof ThumbsUpVariants]
      ?? ThumbsUpVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ThumbsUpIcon instead. */
export { ThumbsUpIcon as ThumbsUp };

const TicketVariants = {
  "duo-semibold": TicketIconDuoSemibold,
  "fill-semibold": TicketIconFillSemibold,
  "semibold": TicketIconSemibold,
};

export const TicketIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TicketVariants[variant as keyof typeof TicketVariants]
      ?? TicketVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TicketIcon instead. */
export { TicketIcon as Ticket };

const TrainVariants = {
  "duo-semibold": TrainIconDuoSemibold,
  "fill-semibold": TrainIconFillSemibold,
  "semibold": TrainIconSemibold,
};

export const TrainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrainVariants[variant as keyof typeof TrainVariants]
      ?? TrainVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrainIcon instead. */
export { TrainIcon as Train };

const TrashVariants = {
  "duo-semibold": TrashIconDuoSemibold,
  "fill-semibold": TrashIconFillSemibold,
  "semibold": TrashIconSemibold,
};

export const TrashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashVariants[variant as keyof typeof TrashVariants]
      ?? TrashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashIcon instead. */
export { TrashIcon as Trash };

const TrashSlashVariants = {
  "duo-semibold": TrashSlashIconDuoSemibold,
  "fill-semibold": TrashSlashIconFillSemibold,
  "semibold": TrashSlashIconSemibold,
};

export const TrashSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrashSlashVariants[variant as keyof typeof TrashSlashVariants]
      ?? TrashSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrashSlashIcon instead. */
export { TrashSlashIcon as TrashSlash };

const TreeVariants = {
  "duo-semibold": TreeIconDuoSemibold,
  "fill-semibold": TreeIconFillSemibold,
  "semibold": TreeIconSemibold,
};

export const TreeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreeVariants[variant as keyof typeof TreeVariants]
      ?? TreeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreeIcon instead. */
export { TreeIcon as Tree };

const TriangleVariants = {
  "duo-semibold": TriangleIconDuoSemibold,
  "fill-semibold": TriangleIconFillSemibold,
  "semibold": TriangleIconSemibold,
};

export const TriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TriangleVariants[variant as keyof typeof TriangleVariants]
      ?? TriangleVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TriangleIcon instead. */
export { TriangleIcon as Triangle };

const TrophyVariants = {
  "duo-semibold": TrophyIconDuoSemibold,
  "fill-semibold": TrophyIconFillSemibold,
  "semibold": TrophyIconSemibold,
};

export const TrophyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TrophyVariants[variant as keyof typeof TrophyVariants]
      ?? TrophyVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TrophyIcon instead. */
export { TrophyIcon as Trophy };

const TruckVariants = {
  "duo-semibold": TruckIconDuoSemibold,
  "fill-semibold": TruckIconFillSemibold,
  "semibold": TruckIconSemibold,
};

export const TruckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TruckVariants[variant as keyof typeof TruckVariants]
      ?? TruckVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TruckIcon instead. */
export { TruckIcon as Truck };

const TvRetroVariants = {
  "duo-semibold": TvRetroIconDuoSemibold,
  "fill-semibold": TvRetroIconFillSemibold,
  "semibold": TvRetroIconSemibold,
};

export const TvRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TvRetroVariants[variant as keyof typeof TvRetroVariants]
      ?? TvRetroVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TvRetroIcon instead. */
export { TvRetroIcon as TvRetro };
