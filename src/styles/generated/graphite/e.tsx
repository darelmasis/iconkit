import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EnvelopeIconThin,
  EqualsIconThin,
  ExclamationTriangleIconThin,
  ExpandIconThin,
  EyeIconThin,
  EyeSlashIconThin,
} from "../../../icons/static/graphite/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EnvelopeVariants = {
  "thin": EnvelopeIconThin,
};

export const EnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeVariants[variant as keyof typeof EnvelopeVariants]
      ?? EnvelopeVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeIcon instead. */
export { EnvelopeIcon as Envelope };

const EqualsVariants = {
  "thin": EqualsIconThin,
};

export const EqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EqualsVariants[variant as keyof typeof EqualsVariants]
      ?? EqualsVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EqualsIcon instead. */
export { EqualsIcon as Equals };

const ExclamationTriangleVariants = {
  "thin": ExclamationTriangleIconThin,
};

export const ExclamationTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExclamationTriangleVariants[variant as keyof typeof ExclamationTriangleVariants]
      ?? ExclamationTriangleVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExclamationTriangleIcon instead. */
export { ExclamationTriangleIcon as ExclamationTriangle };

const ExpandVariants = {
  "thin": ExpandIconThin,
};

export const ExpandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandVariants[variant as keyof typeof ExpandVariants]
      ?? ExpandVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandIcon instead. */
export { ExpandIcon as Expand };

const EyeVariants = {
  "thin": EyeIconThin,
};

export const EyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeVariants[variant as keyof typeof EyeVariants]
      ?? EyeVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeIcon instead. */
export { EyeIcon as Eye };

const EyeSlashVariants = {
  "thin": EyeSlashIconThin,
};

export const EyeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeSlashVariants[variant as keyof typeof EyeSlashVariants]
      ?? EyeSlashVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeSlashIcon instead. */
export { EyeSlashIcon as EyeSlash };
