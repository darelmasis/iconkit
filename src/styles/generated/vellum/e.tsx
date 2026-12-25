import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EnvelopeIconSolid,
  EnvelopeBadgeIconSolid,
  EqualsIconSolid,
  ExclamationTriangleIconSolid,
  ExpandIconSolid,
  EyeIconSolid,
  EyeSlashIconSolid,
} from "../../../icons/static/vellum/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EnvelopeVariants = {
  "solid": EnvelopeIconSolid,
};

export const EnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeVariants[variant as keyof typeof EnvelopeVariants]
      ?? EnvelopeVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeIcon instead. */
export { EnvelopeIcon as Envelope };

const EnvelopeBadgeVariants = {
  "solid": EnvelopeBadgeIconSolid,
};

export const EnvelopeBadgeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeBadgeVariants[variant as keyof typeof EnvelopeBadgeVariants]
      ?? EnvelopeBadgeVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeBadgeIcon instead. */
export { EnvelopeBadgeIcon as EnvelopeBadge };

const EqualsVariants = {
  "solid": EqualsIconSolid,
};

export const EqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EqualsVariants[variant as keyof typeof EqualsVariants]
      ?? EqualsVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EqualsIcon instead. */
export { EqualsIcon as Equals };

const ExclamationTriangleVariants = {
  "solid": ExclamationTriangleIconSolid,
};

export const ExclamationTriangleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExclamationTriangleVariants[variant as keyof typeof ExclamationTriangleVariants]
      ?? ExclamationTriangleVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExclamationTriangleIcon instead. */
export { ExclamationTriangleIcon as ExclamationTriangle };

const ExpandVariants = {
  "solid": ExpandIconSolid,
};

export const ExpandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandVariants[variant as keyof typeof ExpandVariants]
      ?? ExpandVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandIcon instead. */
export { ExpandIcon as Expand };

const EyeVariants = {
  "solid": EyeIconSolid,
};

export const EyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeVariants[variant as keyof typeof EyeVariants]
      ?? EyeVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeIcon instead. */
export { EyeIcon as Eye };

const EyeSlashVariants = {
  "solid": EyeSlashIconSolid,
};

export const EyeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeSlashVariants[variant as keyof typeof EyeSlashVariants]
      ?? EyeSlashVariants["solid"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeSlashIcon instead. */
export { EyeSlashIcon as EyeSlash };
