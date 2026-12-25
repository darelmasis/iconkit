import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EllipsisIconDuoRegular,
  EllipsisIconFillRegular,
  EllipsisIconRegular,
  EnvelopeIconDuoRegular,
  EnvelopeIconFillRegular,
  EnvelopeIconRegular,
  EqualsIconDuoRegular,
  EqualsIconFillRegular,
  EqualsIconRegular,
  ExclamationTriangleIconDuoRegular,
  ExclamationTriangleIconFillRegular,
  ExclamationTriangleIconRegular,
  ExpandIconDuoRegular,
  ExpandIconFillRegular,
  ExpandIconRegular,
  EyeIconDuoRegular,
  EyeIconFillRegular,
  EyeIconRegular,
  EyeSlashIconDuoRegular,
  EyeSlashIconFillRegular,
  EyeSlashIconRegular,
} from "../../../icons/static/jelly/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EllipsisVariants = {
  "duo-regular": EllipsisIconDuoRegular,
  "fill-regular": EllipsisIconFillRegular,
  "regular": EllipsisIconRegular,
};

export const EllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EllipsisVariants[variant as keyof typeof EllipsisVariants]
      ?? EllipsisVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EllipsisIcon instead. */
export { EllipsisIcon as Ellipsis };

const EnvelopeVariants = {
  "duo-regular": EnvelopeIconDuoRegular,
  "fill-regular": EnvelopeIconFillRegular,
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
  "fill-regular": EqualsIconFillRegular,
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
  "fill-regular": ExclamationTriangleIconFillRegular,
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
  "fill-regular": ExpandIconFillRegular,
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
  "fill-regular": EyeIconFillRegular,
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
  "fill-regular": EyeSlashIconFillRegular,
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
