import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  PaintBrushIconSemibold,
  PaintbrushSlashIconSemibold,
  PaletteIconSemibold,
  PaperPlaneIconSemibold,
  PaperclipIconSemibold,
  PauseIconSemibold,
  PawIconSemibold,
  PenIconSemibold,
  PenLineIconSemibold,
  PenNibIconSemibold,
  PenSlashIconSemibold,
  PencilIconSemibold,
  PencilLineIconSemibold,
  PercentIconSemibold,
  PhoneIconSemibold,
  PhoneArrowDownIconSemibold,
  PhoneArrowRightIconSemibold,
  PhoneArrowUpIconSemibold,
  PhoneHangupIconSemibold,
  PhonePlusIconSemibold,
  PhoneSlashIconSemibold,
  PhoneVolumeIconSemibold,
  PhoneXmarkIconSemibold,
  PlaneIconSemibold,
  PlaneUpIconSemibold,
  PlayIconSemibold,
  PlayPauseIconSemibold,
  PoopIconSemibold,
  PrintIconSemibold,
} from "../../../icons/static/whiteboard/p.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const PaintBrushVariants = {
  "semibold": PaintBrushIconSemibold,
};

export const PaintBrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintBrushVariants[variant as keyof typeof PaintBrushVariants]
      ?? PaintBrushVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintBrushIcon instead. */
export { PaintBrushIcon as PaintBrush };

const PaintbrushSlashVariants = {
  "semibold": PaintbrushSlashIconSemibold,
};

export const PaintbrushSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintbrushSlashVariants[variant as keyof typeof PaintbrushSlashVariants]
      ?? PaintbrushSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintbrushSlashIcon instead. */
export { PaintbrushSlashIcon as PaintbrushSlash };

const PaletteVariants = {
  "semibold": PaletteIconSemibold,
};

export const PaletteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteVariants[variant as keyof typeof PaletteVariants]
      ?? PaletteVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteIcon instead. */
export { PaletteIcon as Palette };

const PaperPlaneVariants = {
  "semibold": PaperPlaneIconSemibold,
};

export const PaperPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneVariants[variant as keyof typeof PaperPlaneVariants]
      ?? PaperPlaneVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneIcon instead. */
export { PaperPlaneIcon as PaperPlane };

const PaperclipVariants = {
  "semibold": PaperclipIconSemibold,
};

export const PaperclipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVariants[variant as keyof typeof PaperclipVariants]
      ?? PaperclipVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipIcon instead. */
export { PaperclipIcon as Paperclip };

const PauseVariants = {
  "semibold": PauseIconSemibold,
};

export const PauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PauseVariants[variant as keyof typeof PauseVariants]
      ?? PauseVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PauseIcon instead. */
export { PauseIcon as Pause };

const PawVariants = {
  "semibold": PawIconSemibold,
};

export const PawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawVariants[variant as keyof typeof PawVariants]
      ?? PawVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawIcon instead. */
export { PawIcon as Paw };

const PenVariants = {
  "semibold": PenIconSemibold,
};

export const PenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenVariants[variant as keyof typeof PenVariants]
      ?? PenVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenIcon instead. */
export { PenIcon as Pen };

const PenLineVariants = {
  "semibold": PenLineIconSemibold,
};

export const PenLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenLineVariants[variant as keyof typeof PenLineVariants]
      ?? PenLineVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenLineIcon instead. */
export { PenLineIcon as PenLine };

const PenNibVariants = {
  "semibold": PenNibIconSemibold,
};

export const PenNibIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenNibVariants[variant as keyof typeof PenNibVariants]
      ?? PenNibVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenNibIcon instead. */
export { PenNibIcon as PenNib };

const PenSlashVariants = {
  "semibold": PenSlashIconSemibold,
};

export const PenSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenSlashVariants[variant as keyof typeof PenSlashVariants]
      ?? PenSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenSlashIcon instead. */
export { PenSlashIcon as PenSlash };

const PencilVariants = {
  "semibold": PencilIconSemibold,
};

export const PencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilVariants[variant as keyof typeof PencilVariants]
      ?? PencilVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilIcon instead. */
export { PencilIcon as Pencil };

const PencilLineVariants = {
  "semibold": PencilLineIconSemibold,
};

export const PencilLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilLineVariants[variant as keyof typeof PencilLineVariants]
      ?? PencilLineVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilLineIcon instead. */
export { PencilLineIcon as PencilLine };

const PercentVariants = {
  "semibold": PercentIconSemibold,
};

export const PercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PercentVariants[variant as keyof typeof PercentVariants]
      ?? PercentVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PercentIcon instead. */
export { PercentIcon as Percent };

const PhoneVariants = {
  "semibold": PhoneIconSemibold,
};

export const PhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVariants[variant as keyof typeof PhoneVariants]
      ?? PhoneVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIcon instead. */
export { PhoneIcon as Phone };

const PhoneArrowDownVariants = {
  "semibold": PhoneArrowDownIconSemibold,
};

export const PhoneArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowDownVariants[variant as keyof typeof PhoneArrowDownVariants]
      ?? PhoneArrowDownVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowDownIcon instead. */
export { PhoneArrowDownIcon as PhoneArrowDown };

const PhoneArrowRightVariants = {
  "semibold": PhoneArrowRightIconSemibold,
};

export const PhoneArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowRightVariants[variant as keyof typeof PhoneArrowRightVariants]
      ?? PhoneArrowRightVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowRightIcon instead. */
export { PhoneArrowRightIcon as PhoneArrowRight };

const PhoneArrowUpVariants = {
  "semibold": PhoneArrowUpIconSemibold,
};

export const PhoneArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowUpVariants[variant as keyof typeof PhoneArrowUpVariants]
      ?? PhoneArrowUpVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowUpIcon instead. */
export { PhoneArrowUpIcon as PhoneArrowUp };

const PhoneHangupVariants = {
  "semibold": PhoneHangupIconSemibold,
};

export const PhoneHangupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneHangupVariants[variant as keyof typeof PhoneHangupVariants]
      ?? PhoneHangupVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneHangupIcon instead. */
export { PhoneHangupIcon as PhoneHangup };

const PhonePlusVariants = {
  "semibold": PhonePlusIconSemibold,
};

export const PhonePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhonePlusVariants[variant as keyof typeof PhonePlusVariants]
      ?? PhonePlusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhonePlusIcon instead. */
export { PhonePlusIcon as PhonePlus };

const PhoneSlashVariants = {
  "semibold": PhoneSlashIconSemibold,
};

export const PhoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSlashVariants[variant as keyof typeof PhoneSlashVariants]
      ?? PhoneSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSlashIcon instead. */
export { PhoneSlashIcon as PhoneSlash };

const PhoneVolumeVariants = {
  "semibold": PhoneVolumeIconSemibold,
};

export const PhoneVolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVolumeVariants[variant as keyof typeof PhoneVolumeVariants]
      ?? PhoneVolumeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneVolumeIcon instead. */
export { PhoneVolumeIcon as PhoneVolume };

const PhoneXmarkVariants = {
  "semibold": PhoneXmarkIconSemibold,
};

export const PhoneXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneXmarkVariants[variant as keyof typeof PhoneXmarkVariants]
      ?? PhoneXmarkVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneXmarkIcon instead. */
export { PhoneXmarkIcon as PhoneXmark };

const PlaneVariants = {
  "semibold": PlaneIconSemibold,
};

export const PlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneVariants[variant as keyof typeof PlaneVariants]
      ?? PlaneVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneIcon instead. */
export { PlaneIcon as Plane };

const PlaneUpVariants = {
  "semibold": PlaneUpIconSemibold,
};

export const PlaneUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneUpVariants[variant as keyof typeof PlaneUpVariants]
      ?? PlaneUpVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneUpIcon instead. */
export { PlaneUpIcon as PlaneUp };

const PlayVariants = {
  "semibold": PlayIconSemibold,
};

export const PlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayVariants[variant as keyof typeof PlayVariants]
      ?? PlayVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayIcon instead. */
export { PlayIcon as Play };

const PlayPauseVariants = {
  "semibold": PlayPauseIconSemibold,
};

export const PlayPauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayPauseVariants[variant as keyof typeof PlayPauseVariants]
      ?? PlayPauseVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayPauseIcon instead. */
export { PlayPauseIcon as PlayPause };

const PoopVariants = {
  "semibold": PoopIconSemibold,
};

export const PoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PoopVariants[variant as keyof typeof PoopVariants]
      ?? PoopVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PoopIcon instead. */
export { PoopIcon as Poop };

const PrintVariants = {
  "semibold": PrintIconSemibold,
};

export const PrintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintVariants[variant as keyof typeof PrintVariants]
      ?? PrintVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintIcon instead. */
export { PrintIcon as Print };
