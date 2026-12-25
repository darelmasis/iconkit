import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  PaletteIconDuoSolid,
  PaletteIconSolid,
  PaperPlaneIconDuoSolid,
  PaperPlaneIconSolid,
  PaperclipIconDuoSolid,
  PaperclipIconSolid,
  PauseIconDuoSolid,
  PauseIconSolid,
  PawIconDuoSolid,
  PawIconSolid,
  PencilIconDuoSolid,
  PencilIconSolid,
  PercentIconDuoSolid,
  PercentIconSolid,
  PhoneIconDuoSolid,
  PhoneIconSolid,
  PhoneSlashIconDuoSolid,
  PhoneSlashIconSolid,
  PlaneIconDuoSolid,
  PlaneIconSolid,
  PlayIconDuoSolid,
  PlayIconSolid,
  PlayPauseIconDuoSolid,
  PlayPauseIconSolid,
  PrintIconDuoSolid,
  PrintIconSolid,
} from "../../../icons/static/notdog/p.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const PaletteVariants = {
  "duo-solid": PaletteIconDuoSolid,
  "solid": PaletteIconSolid,
};

export const PaletteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaletteVariants[variant as keyof typeof PaletteVariants]
      ?? PaletteVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaletteIcon instead. */
export { PaletteIcon as Palette };

const PaperPlaneVariants = {
  "duo-solid": PaperPlaneIconDuoSolid,
  "solid": PaperPlaneIconSolid,
};

export const PaperPlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperPlaneVariants[variant as keyof typeof PaperPlaneVariants]
      ?? PaperPlaneVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperPlaneIcon instead. */
export { PaperPlaneIcon as PaperPlane };

const PaperclipVariants = {
  "duo-solid": PaperclipIconDuoSolid,
  "solid": PaperclipIconSolid,
};

export const PaperclipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PaperclipVariants[variant as keyof typeof PaperclipVariants]
      ?? PaperclipVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PaperclipIcon instead. */
export { PaperclipIcon as Paperclip };

const PauseVariants = {
  "duo-solid": PauseIconDuoSolid,
  "solid": PauseIconSolid,
};

export const PauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PauseVariants[variant as keyof typeof PauseVariants]
      ?? PauseVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PauseIcon instead. */
export { PauseIcon as Pause };

const PawVariants = {
  "duo-solid": PawIconDuoSolid,
  "solid": PawIconSolid,
};

export const PawIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PawVariants[variant as keyof typeof PawVariants]
      ?? PawVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PawIcon instead. */
export { PawIcon as Paw };

const PencilVariants = {
  "duo-solid": PencilIconDuoSolid,
  "solid": PencilIconSolid,
};

export const PencilIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PencilVariants[variant as keyof typeof PencilVariants]
      ?? PencilVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PencilIcon instead. */
export { PencilIcon as Pencil };

const PercentVariants = {
  "duo-solid": PercentIconDuoSolid,
  "solid": PercentIconSolid,
};

export const PercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PercentVariants[variant as keyof typeof PercentVariants]
      ?? PercentVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PercentIcon instead. */
export { PercentIcon as Percent };

const PhoneVariants = {
  "duo-solid": PhoneIconDuoSolid,
  "solid": PhoneIconSolid,
};

export const PhoneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneVariants[variant as keyof typeof PhoneVariants]
      ?? PhoneVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneIcon instead. */
export { PhoneIcon as Phone };

const PhoneSlashVariants = {
  "duo-solid": PhoneSlashIconDuoSolid,
  "solid": PhoneSlashIconSolid,
};

export const PhoneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PhoneSlashVariants[variant as keyof typeof PhoneSlashVariants]
      ?? PhoneSlashVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PhoneSlashIcon instead. */
export { PhoneSlashIcon as PhoneSlash };

const PlaneVariants = {
  "duo-solid": PlaneIconDuoSolid,
  "solid": PlaneIconSolid,
};

export const PlaneIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlaneVariants[variant as keyof typeof PlaneVariants]
      ?? PlaneVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlaneIcon instead. */
export { PlaneIcon as Plane };

const PlayVariants = {
  "duo-solid": PlayIconDuoSolid,
  "solid": PlayIconSolid,
};

export const PlayIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayVariants[variant as keyof typeof PlayVariants]
      ?? PlayVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayIcon instead. */
export { PlayIcon as Play };

const PlayPauseVariants = {
  "duo-solid": PlayPauseIconDuoSolid,
  "solid": PlayPauseIconSolid,
};

export const PlayPauseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PlayPauseVariants[variant as keyof typeof PlayPauseVariants]
      ?? PlayPauseVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PlayPauseIcon instead. */
export { PlayPauseIcon as PlayPause };

const PrintVariants = {
  "duo-solid": PrintIconDuoSolid,
  "solid": PrintIconSolid,
};

export const PrintIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = PrintVariants[variant as keyof typeof PrintVariants]
      ?? PrintVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use PrintIcon instead. */
export { PrintIcon as Print };
