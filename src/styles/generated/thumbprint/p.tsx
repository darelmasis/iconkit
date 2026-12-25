import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  PaletteIconLight,
  PaperPlaneIconLight,
  PaperclipIconLight,
  PauseIconLight,
  PawIconLight,
  PenIconLight,
  PencilIconLight,
  PercentIconLight,
  PhoneIconLight,
  PhoneSlashIconLight,
  PlaneIconLight,
  PlayIconLight,
  PlayPauseIconLight,
  PrintIconLight,
} from "../../../icons/static/thumbprint/p.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const PaletteVariants = {
  "light": PaletteIconLight,
};

export const PaletteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteVariants[variant as keyof typeof PaletteVariants]
      ?? PaletteVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteIcon instead. */
export { PaletteIcon as Palette };

const PaperPlaneVariants = {
  "light": PaperPlaneIconLight,
};

export const PaperPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneVariants[variant as keyof typeof PaperPlaneVariants]
      ?? PaperPlaneVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneIcon instead. */
export { PaperPlaneIcon as PaperPlane };

const PaperclipVariants = {
  "light": PaperclipIconLight,
};

export const PaperclipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVariants[variant as keyof typeof PaperclipVariants]
      ?? PaperclipVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipIcon instead. */
export { PaperclipIcon as Paperclip };

const PauseVariants = {
  "light": PauseIconLight,
};

export const PauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PauseVariants[variant as keyof typeof PauseVariants]
      ?? PauseVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PauseIcon instead. */
export { PauseIcon as Pause };

const PawVariants = {
  "light": PawIconLight,
};

export const PawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawVariants[variant as keyof typeof PawVariants]
      ?? PawVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawIcon instead. */
export { PawIcon as Paw };

const PenVariants = {
  "light": PenIconLight,
};

export const PenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PenVariants[variant as keyof typeof PenVariants]
      ?? PenVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PenIcon instead. */
export { PenIcon as Pen };

const PencilVariants = {
  "light": PencilIconLight,
};

export const PencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilVariants[variant as keyof typeof PencilVariants]
      ?? PencilVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilIcon instead. */
export { PencilIcon as Pencil };

const PercentVariants = {
  "light": PercentIconLight,
};

export const PercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PercentVariants[variant as keyof typeof PercentVariants]
      ?? PercentVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PercentIcon instead. */
export { PercentIcon as Percent };

const PhoneVariants = {
  "light": PhoneIconLight,
};

export const PhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVariants[variant as keyof typeof PhoneVariants]
      ?? PhoneVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIcon instead. */
export { PhoneIcon as Phone };

const PhoneSlashVariants = {
  "light": PhoneSlashIconLight,
};

export const PhoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSlashVariants[variant as keyof typeof PhoneSlashVariants]
      ?? PhoneSlashVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSlashIcon instead. */
export { PhoneSlashIcon as PhoneSlash };

const PlaneVariants = {
  "light": PlaneIconLight,
};

export const PlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneVariants[variant as keyof typeof PlaneVariants]
      ?? PlaneVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneIcon instead. */
export { PlaneIcon as Plane };

const PlayVariants = {
  "light": PlayIconLight,
};

export const PlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayVariants[variant as keyof typeof PlayVariants]
      ?? PlayVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayIcon instead. */
export { PlayIcon as Play };

const PlayPauseVariants = {
  "light": PlayPauseIconLight,
};

export const PlayPauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayPauseVariants[variant as keyof typeof PlayPauseVariants]
      ?? PlayPauseVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayPauseIcon instead. */
export { PlayPauseIcon as PlayPause };

const PrintVariants = {
  "light": PrintIconLight,
};

export const PrintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintVariants[variant as keyof typeof PrintVariants]
      ?? PrintVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintIcon instead. */
export { PrintIcon as Print };
