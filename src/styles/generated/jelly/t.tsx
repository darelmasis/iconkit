import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  TagIconDuoRegular,
  TagIconFillRegular,
  TagIconRegular,
  TerminalIconDuoRegular,
  TerminalIconFillRegular,
  TerminalIconRegular,
  ThumbTackIconDuoRegular,
  ThumbTackIconFillRegular,
  ThumbTackIconRegular,
  ThumbsDownIconDuoRegular,
  ThumbsDownIconFillRegular,
  ThumbsDownIconRegular,
  ThumbsUpIconDuoRegular,
  ThumbsUpIconFillRegular,
  ThumbsUpIconRegular,
  TicketIconDuoRegular,
  TicketIconFillRegular,
  TicketIconRegular,
  TrainIconDuoRegular,
  TrainIconFillRegular,
  TrainIconRegular,
  TrashIconDuoRegular,
  TrashIconFillRegular,
  TrashIconRegular,
  TreeIconDuoRegular,
  TreeIconFillRegular,
  TreeIconRegular,
  TriangleIconDuoRegular,
  TriangleIconFillRegular,
  TriangleIconRegular,
  TrophyIconDuoRegular,
  TrophyIconFillRegular,
  TrophyIconRegular,
  TruckIconDuoRegular,
  TruckIconFillRegular,
  TruckIconRegular,
  TvRetroIconDuoRegular,
  TvRetroIconFillRegular,
  TvRetroIconRegular,
} from "../../../icons/static/jelly/t.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const TagVariants = {
  "duo-regular": TagIconDuoRegular,
  "fill-regular": TagIconFillRegular,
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

const TerminalVariants = {
  "duo-regular": TerminalIconDuoRegular,
  "fill-regular": TerminalIconFillRegular,
  "regular": TerminalIconRegular,
};

export const TerminalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = TerminalVariants[variant as keyof typeof TerminalVariants]
      ?? TerminalVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use TerminalIcon instead. */
export { TerminalIcon as Terminal };

const ThumbTackVariants = {
  "duo-regular": ThumbTackIconDuoRegular,
  "fill-regular": ThumbTackIconFillRegular,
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
  "fill-regular": ThumbsDownIconFillRegular,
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
  "fill-regular": ThumbsUpIconFillRegular,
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
  "fill-regular": TicketIconFillRegular,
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
  "fill-regular": TrainIconFillRegular,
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
  "fill-regular": TrashIconFillRegular,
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
  "fill-regular": TreeIconFillRegular,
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
  "fill-regular": TriangleIconFillRegular,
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
  "fill-regular": TrophyIconFillRegular,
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
  "fill-regular": TruckIconFillRegular,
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
  "duo-regular": TvRetroIconDuoRegular,
  "fill-regular": TvRetroIconFillRegular,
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
