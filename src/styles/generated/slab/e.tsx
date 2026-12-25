import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EnvelopeIconDuoRegular,
  EnvelopeIconPressDuoRegular,
  EnvelopeIconPressRegular,
  EnvelopeIconRegular,
  EqualsIconDuoRegular,
  EqualsIconPressDuoRegular,
  EqualsIconPressRegular,
  EqualsIconRegular,
  ExclamationTriangleIconDuoRegular,
  ExclamationTriangleIconPressDuoRegular,
  ExclamationTriangleIconPressRegular,
  ExclamationTriangleIconRegular,
  ExpandIconDuoRegular,
  ExpandIconPressDuoRegular,
  ExpandIconPressRegular,
  ExpandIconRegular,
  EyeIconDuoRegular,
  EyeIconPressDuoRegular,
  EyeIconPressRegular,
  EyeIconRegular,
  EyeSlashIconDuoRegular,
  EyeSlashIconPressDuoRegular,
  EyeSlashIconPressRegular,
  EyeSlashIconRegular,
} from "../../../icons/static/slab/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EnvelopeVariants = {
  "duo-regular": EnvelopeIconDuoRegular,
  "press-duo-regular": EnvelopeIconPressDuoRegular,
  "press-regular": EnvelopeIconPressRegular,
  "regular": EnvelopeIconRegular,
};

export const EnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeVariants[variant as keyof typeof EnvelopeVariants]
      ?? EnvelopeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeIcon instead. */
export { EnvelopeIcon as Envelope };

const EqualsVariants = {
  "duo-regular": EqualsIconDuoRegular,
  "press-duo-regular": EqualsIconPressDuoRegular,
  "press-regular": EqualsIconPressRegular,
  "regular": EqualsIconRegular,
};

export const EqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EqualsVariants[variant as keyof typeof EqualsVariants]
      ?? EqualsVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EqualsIcon instead. */
export { EqualsIcon as Equals };

const ExclamationTriangleVariants = {
  "duo-regular": ExclamationTriangleIconDuoRegular,
  "press-duo-regular": ExclamationTriangleIconPressDuoRegular,
  "press-regular": ExclamationTriangleIconPressRegular,
  "regular": ExclamationTriangleIconRegular,
};

export const ExclamationTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExclamationTriangleVariants[variant as keyof typeof ExclamationTriangleVariants]
      ?? ExclamationTriangleVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExclamationTriangleIcon instead. */
export { ExclamationTriangleIcon as ExclamationTriangle };

const ExpandVariants = {
  "duo-regular": ExpandIconDuoRegular,
  "press-duo-regular": ExpandIconPressDuoRegular,
  "press-regular": ExpandIconPressRegular,
  "regular": ExpandIconRegular,
};

export const ExpandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandVariants[variant as keyof typeof ExpandVariants]
      ?? ExpandVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandIcon instead. */
export { ExpandIcon as Expand };

const EyeVariants = {
  "duo-regular": EyeIconDuoRegular,
  "press-duo-regular": EyeIconPressDuoRegular,
  "press-regular": EyeIconPressRegular,
  "regular": EyeIconRegular,
};

export const EyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeVariants[variant as keyof typeof EyeVariants]
      ?? EyeVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeIcon instead. */
export { EyeIcon as Eye };

const EyeSlashVariants = {
  "duo-regular": EyeSlashIconDuoRegular,
  "press-duo-regular": EyeSlashIconPressDuoRegular,
  "press-regular": EyeSlashIconPressRegular,
  "regular": EyeSlashIconRegular,
};

export const EyeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeSlashVariants[variant as keyof typeof EyeSlashVariants]
      ?? EyeSlashVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeSlashIcon instead. */
export { EyeSlashIcon as EyeSlash };
