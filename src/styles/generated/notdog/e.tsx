import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EnvelopeIconDuoSolid,
  EnvelopeIconSolid,
  EqualsIconDuoSolid,
  EqualsIconSolid,
  ExclamationTriangleIconDuoSolid,
  ExclamationTriangleIconSolid,
  ExpandIconDuoSolid,
  ExpandIconSolid,
  EyeIconDuoSolid,
  EyeIconSolid,
  EyeSlashIconDuoSolid,
  EyeSlashIconSolid,
} from "../../../icons/static/notdog/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EnvelopeVariants = {
  "duo-solid": EnvelopeIconDuoSolid,
  "solid": EnvelopeIconSolid,
};

export const EnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeVariants[variant as keyof typeof EnvelopeVariants]
      ?? EnvelopeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeIcon instead. */
export { EnvelopeIcon as Envelope };

const EqualsVariants = {
  "duo-solid": EqualsIconDuoSolid,
  "solid": EqualsIconSolid,
};

export const EqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EqualsVariants[variant as keyof typeof EqualsVariants]
      ?? EqualsVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EqualsIcon instead. */
export { EqualsIcon as Equals };

const ExclamationTriangleVariants = {
  "duo-solid": ExclamationTriangleIconDuoSolid,
  "solid": ExclamationTriangleIconSolid,
};

export const ExclamationTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExclamationTriangleVariants[variant as keyof typeof ExclamationTriangleVariants]
      ?? ExclamationTriangleVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExclamationTriangleIcon instead. */
export { ExclamationTriangleIcon as ExclamationTriangle };

const ExpandVariants = {
  "duo-solid": ExpandIconDuoSolid,
  "solid": ExpandIconSolid,
};

export const ExpandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandVariants[variant as keyof typeof ExpandVariants]
      ?? ExpandVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandIcon instead. */
export { ExpandIcon as Expand };

const EyeVariants = {
  "duo-solid": EyeIconDuoSolid,
  "solid": EyeIconSolid,
};

export const EyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeVariants[variant as keyof typeof EyeVariants]
      ?? EyeVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeIcon instead. */
export { EyeIcon as Eye };

const EyeSlashVariants = {
  "duo-solid": EyeSlashIconDuoSolid,
  "solid": EyeSlashIconSolid,
};

export const EyeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeSlashVariants[variant as keyof typeof EyeSlashVariants]
      ?? EyeSlashVariants["duo-solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeSlashIcon instead. */
export { EyeSlashIcon as EyeSlash };
