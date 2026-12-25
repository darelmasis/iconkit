import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  PaletteIconDuoRegular,
  PaletteIconFillRegular,
  PaletteIconRegular,
  PaperPlaneIconDuoRegular,
  PaperPlaneIconFillRegular,
  PaperPlaneIconRegular,
  PaperclipIconDuoRegular,
  PaperclipIconFillRegular,
  PaperclipIconRegular,
  PauseIconDuoRegular,
  PauseIconFillRegular,
  PauseIconRegular,
  PawIconDuoRegular,
  PawIconFillRegular,
  PawIconRegular,
  PencilIconDuoRegular,
  PencilIconFillRegular,
  PencilIconRegular,
  PercentIconDuoRegular,
  PercentIconFillRegular,
  PercentIconRegular,
  PhoneIconDuoRegular,
  PhoneIconFillRegular,
  PhoneIconRegular,
  PhoneSlashIconDuoRegular,
  PhoneSlashIconFillRegular,
  PhoneSlashIconRegular,
  PlaneIconDuoRegular,
  PlaneIconFillRegular,
  PlaneIconRegular,
  PlayIconDuoRegular,
  PlayIconFillRegular,
  PlayIconRegular,
  PlayPauseIconDuoRegular,
  PlayPauseIconFillRegular,
  PlayPauseIconRegular,
  PrintIconDuoRegular,
  PrintIconFillRegular,
  PrintIconRegular,
} from "../../../icons/static/jelly/p.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const PaletteVariants = {
  "duo-regular": PaletteIconDuoRegular,
  "fill-regular": PaletteIconFillRegular,
  "regular": PaletteIconRegular,
};

export const PaletteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteVariants[variant as keyof typeof PaletteVariants]
      ?? PaletteVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteIcon instead. */
export { PaletteIcon as Palette };

const PaperPlaneVariants = {
  "duo-regular": PaperPlaneIconDuoRegular,
  "fill-regular": PaperPlaneIconFillRegular,
  "regular": PaperPlaneIconRegular,
};

export const PaperPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneVariants[variant as keyof typeof PaperPlaneVariants]
      ?? PaperPlaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneIcon instead. */
export { PaperPlaneIcon as PaperPlane };

const PaperclipVariants = {
  "duo-regular": PaperclipIconDuoRegular,
  "fill-regular": PaperclipIconFillRegular,
  "regular": PaperclipIconRegular,
};

export const PaperclipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVariants[variant as keyof typeof PaperclipVariants]
      ?? PaperclipVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipIcon instead. */
export { PaperclipIcon as Paperclip };

const PauseVariants = {
  "duo-regular": PauseIconDuoRegular,
  "fill-regular": PauseIconFillRegular,
  "regular": PauseIconRegular,
};

export const PauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PauseVariants[variant as keyof typeof PauseVariants]
      ?? PauseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PauseIcon instead. */
export { PauseIcon as Pause };

const PawVariants = {
  "duo-regular": PawIconDuoRegular,
  "fill-regular": PawIconFillRegular,
  "regular": PawIconRegular,
};

export const PawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawVariants[variant as keyof typeof PawVariants]
      ?? PawVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawIcon instead. */
export { PawIcon as Paw };

const PencilVariants = {
  "duo-regular": PencilIconDuoRegular,
  "fill-regular": PencilIconFillRegular,
  "regular": PencilIconRegular,
};

export const PencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilVariants[variant as keyof typeof PencilVariants]
      ?? PencilVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilIcon instead. */
export { PencilIcon as Pencil };

const PercentVariants = {
  "duo-regular": PercentIconDuoRegular,
  "fill-regular": PercentIconFillRegular,
  "regular": PercentIconRegular,
};

export const PercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PercentVariants[variant as keyof typeof PercentVariants]
      ?? PercentVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PercentIcon instead. */
export { PercentIcon as Percent };

const PhoneVariants = {
  "duo-regular": PhoneIconDuoRegular,
  "fill-regular": PhoneIconFillRegular,
  "regular": PhoneIconRegular,
};

export const PhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVariants[variant as keyof typeof PhoneVariants]
      ?? PhoneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIcon instead. */
export { PhoneIcon as Phone };

const PhoneSlashVariants = {
  "duo-regular": PhoneSlashIconDuoRegular,
  "fill-regular": PhoneSlashIconFillRegular,
  "regular": PhoneSlashIconRegular,
};

export const PhoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSlashVariants[variant as keyof typeof PhoneSlashVariants]
      ?? PhoneSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSlashIcon instead. */
export { PhoneSlashIcon as PhoneSlash };

const PlaneVariants = {
  "duo-regular": PlaneIconDuoRegular,
  "fill-regular": PlaneIconFillRegular,
  "regular": PlaneIconRegular,
};

export const PlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneVariants[variant as keyof typeof PlaneVariants]
      ?? PlaneVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneIcon instead. */
export { PlaneIcon as Plane };

const PlayVariants = {
  "duo-regular": PlayIconDuoRegular,
  "fill-regular": PlayIconFillRegular,
  "regular": PlayIconRegular,
};

export const PlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayVariants[variant as keyof typeof PlayVariants]
      ?? PlayVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayIcon instead. */
export { PlayIcon as Play };

const PlayPauseVariants = {
  "duo-regular": PlayPauseIconDuoRegular,
  "fill-regular": PlayPauseIconFillRegular,
  "regular": PlayPauseIconRegular,
};

export const PlayPauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayPauseVariants[variant as keyof typeof PlayPauseVariants]
      ?? PlayPauseVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayPauseIcon instead. */
export { PlayPauseIcon as PlayPause };

const PrintVariants = {
  "duo-regular": PrintIconDuoRegular,
  "fill-regular": PrintIconFillRegular,
  "regular": PrintIconRegular,
};

export const PrintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintVariants[variant as keyof typeof PrintVariants]
      ?? PrintVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintIcon instead. */
export { PrintIcon as Print };
