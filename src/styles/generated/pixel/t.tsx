import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TagIconRegular,
  ThumbTackIconRegular,
  ThumbsDownIconRegular,
  ThumbsUpIconRegular,
  TicketIconRegular,
  TrainIconRegular,
  TrashIconRegular,
  TreasureChestIconRegular,
  TreeIconRegular,
  TriangleIconRegular,
  TrophyIconRegular,
  TruckIconRegular,
  TvRetroIconRegular,
} from "../../../icons/static/pixel/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TagVariants = {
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

const ThumbTackVariants = {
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

const TreasureChestVariants = {
  "regular": TreasureChestIconRegular,
};

export const TreasureChestIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TreasureChestVariants[variant as keyof typeof TreasureChestVariants]
      ?? TreasureChestVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TreasureChestIcon instead. */
export { TreasureChestIcon as TreasureChest };

const TreeVariants = {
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

const TvRetroVariants = {
  "regular": TvRetroIconRegular,
};

export const TvRetroIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TvRetroVariants[variant as keyof typeof TvRetroVariants]
      ?? TvRetroVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TvRetroIcon instead. */
export { TvRetroIcon as TvRetro };
