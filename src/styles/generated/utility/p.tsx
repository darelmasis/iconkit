import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  PaintBrushIconDuoSemibold,
  PaintBrushIconFillSemibold,
  PaintBrushIconSemibold,
  PaintbrushSlashIconDuoSemibold,
  PaintbrushSlashIconFillSemibold,
  PaintbrushSlashIconSemibold,
  PaletteIconDuoSemibold,
  PaletteIconFillSemibold,
  PaletteIconSemibold,
  PaperPlaneIconDuoSemibold,
  PaperPlaneIconFillSemibold,
  PaperPlaneIconSemibold,
  PaperclipIconDuoSemibold,
  PaperclipIconFillSemibold,
  PaperclipIconSemibold,
  PauseIconDuoSemibold,
  PauseIconFillSemibold,
  PauseIconSemibold,
  PawIconDuoSemibold,
  PawIconFillSemibold,
  PawIconSemibold,
  PenIconDuoSemibold,
  PenIconFillSemibold,
  PenIconSemibold,
  PenLineIconDuoSemibold,
  PenLineIconFillSemibold,
  PenLineIconSemibold,
  PenNibIconDuoSemibold,
  PenNibIconFillSemibold,
  PenNibIconSemibold,
  PenSlashIconDuoSemibold,
  PenSlashIconFillSemibold,
  PenSlashIconSemibold,
  PencilIconDuoSemibold,
  PencilIconFillSemibold,
  PencilIconSemibold,
  PencilLineIconDuoSemibold,
  PencilLineIconFillSemibold,
  PencilLineIconSemibold,
  PercentIconDuoSemibold,
  PercentIconFillSemibold,
  PercentIconSemibold,
  PhoneIconDuoSemibold,
  PhoneIconFillSemibold,
  PhoneIconSemibold,
  PhoneArrowDownIconDuoSemibold,
  PhoneArrowDownIconFillSemibold,
  PhoneArrowDownIconSemibold,
  PhoneArrowRightIconDuoSemibold,
  PhoneArrowRightIconFillSemibold,
  PhoneArrowRightIconSemibold,
  PhoneArrowUpIconDuoSemibold,
  PhoneArrowUpIconFillSemibold,
  PhoneArrowUpIconSemibold,
  PhoneHangupIconDuoSemibold,
  PhoneHangupIconFillSemibold,
  PhoneHangupIconSemibold,
  PhonePlusIconDuoSemibold,
  PhonePlusIconFillSemibold,
  PhonePlusIconSemibold,
  PhoneSlashIconDuoSemibold,
  PhoneSlashIconFillSemibold,
  PhoneSlashIconSemibold,
  PhoneVolumeIconDuoSemibold,
  PhoneVolumeIconFillSemibold,
  PhoneVolumeIconSemibold,
  PhoneXmarkIconDuoSemibold,
  PhoneXmarkIconFillSemibold,
  PhoneXmarkIconSemibold,
  PlaneIconDuoSemibold,
  PlaneIconFillSemibold,
  PlaneIconSemibold,
  PlaneUpIconDuoSemibold,
  PlaneUpIconFillSemibold,
  PlaneUpIconSemibold,
  PlayIconDuoSemibold,
  PlayIconFillSemibold,
  PlayIconSemibold,
  PlayPauseIconDuoSemibold,
  PlayPauseIconFillSemibold,
  PlayPauseIconSemibold,
  PoopIconDuoSemibold,
  PoopIconFillSemibold,
  PoopIconSemibold,
  PrintIconDuoSemibold,
  PrintIconFillSemibold,
  PrintIconSemibold,
} from "../../../icons/static/utility/p.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const PaintBrushVariants = {
  "duo-semibold": PaintBrushIconDuoSemibold,
  "fill-semibold": PaintBrushIconFillSemibold,
  "semibold": PaintBrushIconSemibold,
};

export const PaintBrushIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintBrushVariants[variant as keyof typeof PaintBrushVariants]
      ?? PaintBrushVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintBrushIcon instead. */
export { PaintBrushIcon as PaintBrush };

const PaintbrushSlashVariants = {
  "duo-semibold": PaintbrushSlashIconDuoSemibold,
  "fill-semibold": PaintbrushSlashIconFillSemibold,
  "semibold": PaintbrushSlashIconSemibold,
};

export const PaintbrushSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaintbrushSlashVariants[variant as keyof typeof PaintbrushSlashVariants]
      ?? PaintbrushSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaintbrushSlashIcon instead. */
export { PaintbrushSlashIcon as PaintbrushSlash };

const PaletteVariants = {
  "duo-semibold": PaletteIconDuoSemibold,
  "fill-semibold": PaletteIconFillSemibold,
  "semibold": PaletteIconSemibold,
};

export const PaletteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteVariants[variant as keyof typeof PaletteVariants]
      ?? PaletteVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteIcon instead. */
export { PaletteIcon as Palette };

const PaperPlaneVariants = {
  "duo-semibold": PaperPlaneIconDuoSemibold,
  "fill-semibold": PaperPlaneIconFillSemibold,
  "semibold": PaperPlaneIconSemibold,
};

export const PaperPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneVariants[variant as keyof typeof PaperPlaneVariants]
      ?? PaperPlaneVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneIcon instead. */
export { PaperPlaneIcon as PaperPlane };

const PaperclipVariants = {
  "duo-semibold": PaperclipIconDuoSemibold,
  "fill-semibold": PaperclipIconFillSemibold,
  "semibold": PaperclipIconSemibold,
};

export const PaperclipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVariants[variant as keyof typeof PaperclipVariants]
      ?? PaperclipVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipIcon instead. */
export { PaperclipIcon as Paperclip };

const PauseVariants = {
  "duo-semibold": PauseIconDuoSemibold,
  "fill-semibold": PauseIconFillSemibold,
  "semibold": PauseIconSemibold,
};

export const PauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PauseVariants[variant as keyof typeof PauseVariants]
      ?? PauseVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PauseIcon instead. */
export { PauseIcon as Pause };

const PawVariants = {
  "duo-semibold": PawIconDuoSemibold,
  "fill-semibold": PawIconFillSemibold,
  "semibold": PawIconSemibold,
};

export const PawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawVariants[variant as keyof typeof PawVariants]
      ?? PawVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawIcon instead. */
export { PawIcon as Paw };

const PenVariants = {
  "duo-semibold": PenIconDuoSemibold,
  "fill-semibold": PenIconFillSemibold,
  "semibold": PenIconSemibold,
};

export const PenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenVariants[variant as keyof typeof PenVariants]
      ?? PenVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenIcon instead. */
export { PenIcon as Pen };

const PenLineVariants = {
  "duo-semibold": PenLineIconDuoSemibold,
  "fill-semibold": PenLineIconFillSemibold,
  "semibold": PenLineIconSemibold,
};

export const PenLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenLineVariants[variant as keyof typeof PenLineVariants]
      ?? PenLineVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenLineIcon instead. */
export { PenLineIcon as PenLine };

const PenNibVariants = {
  "duo-semibold": PenNibIconDuoSemibold,
  "fill-semibold": PenNibIconFillSemibold,
  "semibold": PenNibIconSemibold,
};

export const PenNibIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenNibVariants[variant as keyof typeof PenNibVariants]
      ?? PenNibVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenNibIcon instead. */
export { PenNibIcon as PenNib };

const PenSlashVariants = {
  "duo-semibold": PenSlashIconDuoSemibold,
  "fill-semibold": PenSlashIconFillSemibold,
  "semibold": PenSlashIconSemibold,
};

export const PenSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenSlashVariants[variant as keyof typeof PenSlashVariants]
      ?? PenSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenSlashIcon instead. */
export { PenSlashIcon as PenSlash };

const PencilVariants = {
  "duo-semibold": PencilIconDuoSemibold,
  "fill-semibold": PencilIconFillSemibold,
  "semibold": PencilIconSemibold,
};

export const PencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilVariants[variant as keyof typeof PencilVariants]
      ?? PencilVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilIcon instead. */
export { PencilIcon as Pencil };

const PencilLineVariants = {
  "duo-semibold": PencilLineIconDuoSemibold,
  "fill-semibold": PencilLineIconFillSemibold,
  "semibold": PencilLineIconSemibold,
};

export const PencilLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilLineVariants[variant as keyof typeof PencilLineVariants]
      ?? PencilLineVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilLineIcon instead. */
export { PencilLineIcon as PencilLine };

const PercentVariants = {
  "duo-semibold": PercentIconDuoSemibold,
  "fill-semibold": PercentIconFillSemibold,
  "semibold": PercentIconSemibold,
};

export const PercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PercentVariants[variant as keyof typeof PercentVariants]
      ?? PercentVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PercentIcon instead. */
export { PercentIcon as Percent };

const PhoneVariants = {
  "duo-semibold": PhoneIconDuoSemibold,
  "fill-semibold": PhoneIconFillSemibold,
  "semibold": PhoneIconSemibold,
};

export const PhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVariants[variant as keyof typeof PhoneVariants]
      ?? PhoneVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIcon instead. */
export { PhoneIcon as Phone };

const PhoneArrowDownVariants = {
  "duo-semibold": PhoneArrowDownIconDuoSemibold,
  "fill-semibold": PhoneArrowDownIconFillSemibold,
  "semibold": PhoneArrowDownIconSemibold,
};

export const PhoneArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowDownVariants[variant as keyof typeof PhoneArrowDownVariants]
      ?? PhoneArrowDownVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowDownIcon instead. */
export { PhoneArrowDownIcon as PhoneArrowDown };

const PhoneArrowRightVariants = {
  "duo-semibold": PhoneArrowRightIconDuoSemibold,
  "fill-semibold": PhoneArrowRightIconFillSemibold,
  "semibold": PhoneArrowRightIconSemibold,
};

export const PhoneArrowRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowRightVariants[variant as keyof typeof PhoneArrowRightVariants]
      ?? PhoneArrowRightVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowRightIcon instead. */
export { PhoneArrowRightIcon as PhoneArrowRight };

const PhoneArrowUpVariants = {
  "duo-semibold": PhoneArrowUpIconDuoSemibold,
  "fill-semibold": PhoneArrowUpIconFillSemibold,
  "semibold": PhoneArrowUpIconSemibold,
};

export const PhoneArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneArrowUpVariants[variant as keyof typeof PhoneArrowUpVariants]
      ?? PhoneArrowUpVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneArrowUpIcon instead. */
export { PhoneArrowUpIcon as PhoneArrowUp };

const PhoneHangupVariants = {
  "duo-semibold": PhoneHangupIconDuoSemibold,
  "fill-semibold": PhoneHangupIconFillSemibold,
  "semibold": PhoneHangupIconSemibold,
};

export const PhoneHangupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneHangupVariants[variant as keyof typeof PhoneHangupVariants]
      ?? PhoneHangupVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneHangupIcon instead. */
export { PhoneHangupIcon as PhoneHangup };

const PhonePlusVariants = {
  "duo-semibold": PhonePlusIconDuoSemibold,
  "fill-semibold": PhonePlusIconFillSemibold,
  "semibold": PhonePlusIconSemibold,
};

export const PhonePlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhonePlusVariants[variant as keyof typeof PhonePlusVariants]
      ?? PhonePlusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhonePlusIcon instead. */
export { PhonePlusIcon as PhonePlus };

const PhoneSlashVariants = {
  "duo-semibold": PhoneSlashIconDuoSemibold,
  "fill-semibold": PhoneSlashIconFillSemibold,
  "semibold": PhoneSlashIconSemibold,
};

export const PhoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSlashVariants[variant as keyof typeof PhoneSlashVariants]
      ?? PhoneSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSlashIcon instead. */
export { PhoneSlashIcon as PhoneSlash };

const PhoneVolumeVariants = {
  "duo-semibold": PhoneVolumeIconDuoSemibold,
  "fill-semibold": PhoneVolumeIconFillSemibold,
  "semibold": PhoneVolumeIconSemibold,
};

export const PhoneVolumeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVolumeVariants[variant as keyof typeof PhoneVolumeVariants]
      ?? PhoneVolumeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneVolumeIcon instead. */
export { PhoneVolumeIcon as PhoneVolume };

const PhoneXmarkVariants = {
  "duo-semibold": PhoneXmarkIconDuoSemibold,
  "fill-semibold": PhoneXmarkIconFillSemibold,
  "semibold": PhoneXmarkIconSemibold,
};

export const PhoneXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneXmarkVariants[variant as keyof typeof PhoneXmarkVariants]
      ?? PhoneXmarkVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneXmarkIcon instead. */
export { PhoneXmarkIcon as PhoneXmark };

const PlaneVariants = {
  "duo-semibold": PlaneIconDuoSemibold,
  "fill-semibold": PlaneIconFillSemibold,
  "semibold": PlaneIconSemibold,
};

export const PlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneVariants[variant as keyof typeof PlaneVariants]
      ?? PlaneVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneIcon instead. */
export { PlaneIcon as Plane };

const PlaneUpVariants = {
  "duo-semibold": PlaneUpIconDuoSemibold,
  "fill-semibold": PlaneUpIconFillSemibold,
  "semibold": PlaneUpIconSemibold,
};

export const PlaneUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneUpVariants[variant as keyof typeof PlaneUpVariants]
      ?? PlaneUpVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneUpIcon instead. */
export { PlaneUpIcon as PlaneUp };

const PlayVariants = {
  "duo-semibold": PlayIconDuoSemibold,
  "fill-semibold": PlayIconFillSemibold,
  "semibold": PlayIconSemibold,
};

export const PlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayVariants[variant as keyof typeof PlayVariants]
      ?? PlayVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayIcon instead. */
export { PlayIcon as Play };

const PlayPauseVariants = {
  "duo-semibold": PlayPauseIconDuoSemibold,
  "fill-semibold": PlayPauseIconFillSemibold,
  "semibold": PlayPauseIconSemibold,
};

export const PlayPauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayPauseVariants[variant as keyof typeof PlayPauseVariants]
      ?? PlayPauseVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayPauseIcon instead. */
export { PlayPauseIcon as PlayPause };

const PoopVariants = {
  "duo-semibold": PoopIconDuoSemibold,
  "fill-semibold": PoopIconFillSemibold,
  "semibold": PoopIconSemibold,
};

export const PoopIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PoopVariants[variant as keyof typeof PoopVariants]
      ?? PoopVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PoopIcon instead. */
export { PoopIcon as Poop };

const PrintVariants = {
  "duo-semibold": PrintIconDuoSemibold,
  "fill-semibold": PrintIconFillSemibold,
  "semibold": PrintIconSemibold,
};

export const PrintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintVariants[variant as keyof typeof PrintVariants]
      ?? PrintVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintIcon instead. */
export { PrintIcon as Print };
