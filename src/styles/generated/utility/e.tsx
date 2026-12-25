import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EditIconDuoSemibold,
  EditIconFillSemibold,
  EditIconSemibold,
  EllipsisIconDuoSemibold,
  EllipsisIconFillSemibold,
  EllipsisIconSemibold,
  EnvelopeIconDuoSemibold,
  EnvelopeIconFillSemibold,
  EnvelopeIconSemibold,
  EnvelopeOpenIconDuoSemibold,
  EnvelopeOpenIconFillSemibold,
  EnvelopeOpenIconSemibold,
  EqualsIconDuoSemibold,
  EqualsIconFillSemibold,
  EqualsIconSemibold,
  ExpandIconDuoSemibold,
  ExpandIconFillSemibold,
  ExpandIconSemibold,
  EyeIconDuoSemibold,
  EyeIconFillSemibold,
  EyeIconSemibold,
  EyeSlashIconDuoSemibold,
  EyeSlashIconFillSemibold,
  EyeSlashIconSemibold,
} from "../../../icons/static/utility/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EditVariants = {
  "duo-semibold": EditIconDuoSemibold,
  "fill-semibold": EditIconFillSemibold,
  "semibold": EditIconSemibold,
};

export const EditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EditVariants[variant as keyof typeof EditVariants]
      ?? EditVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EditIcon instead. */
export { EditIcon as Edit };

const EllipsisVariants = {
  "duo-semibold": EllipsisIconDuoSemibold,
  "fill-semibold": EllipsisIconFillSemibold,
  "semibold": EllipsisIconSemibold,
};

export const EllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EllipsisVariants[variant as keyof typeof EllipsisVariants]
      ?? EllipsisVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EllipsisIcon instead. */
export { EllipsisIcon as Ellipsis };

const EnvelopeVariants = {
  "duo-semibold": EnvelopeIconDuoSemibold,
  "fill-semibold": EnvelopeIconFillSemibold,
  "semibold": EnvelopeIconSemibold,
};

export const EnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeVariants[variant as keyof typeof EnvelopeVariants]
      ?? EnvelopeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeIcon instead. */
export { EnvelopeIcon as Envelope };

const EnvelopeOpenVariants = {
  "duo-semibold": EnvelopeOpenIconDuoSemibold,
  "fill-semibold": EnvelopeOpenIconFillSemibold,
  "semibold": EnvelopeOpenIconSemibold,
};

export const EnvelopeOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeOpenVariants[variant as keyof typeof EnvelopeOpenVariants]
      ?? EnvelopeOpenVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeOpenIcon instead. */
export { EnvelopeOpenIcon as EnvelopeOpen };

const EqualsVariants = {
  "duo-semibold": EqualsIconDuoSemibold,
  "fill-semibold": EqualsIconFillSemibold,
  "semibold": EqualsIconSemibold,
};

export const EqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EqualsVariants[variant as keyof typeof EqualsVariants]
      ?? EqualsVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EqualsIcon instead. */
export { EqualsIcon as Equals };

const ExpandVariants = {
  "duo-semibold": ExpandIconDuoSemibold,
  "fill-semibold": ExpandIconFillSemibold,
  "semibold": ExpandIconSemibold,
};

export const ExpandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandVariants[variant as keyof typeof ExpandVariants]
      ?? ExpandVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandIcon instead. */
export { ExpandIcon as Expand };

const EyeVariants = {
  "duo-semibold": EyeIconDuoSemibold,
  "fill-semibold": EyeIconFillSemibold,
  "semibold": EyeIconSemibold,
};

export const EyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeVariants[variant as keyof typeof EyeVariants]
      ?? EyeVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeIcon instead. */
export { EyeIcon as Eye };

const EyeSlashVariants = {
  "duo-semibold": EyeSlashIconDuoSemibold,
  "fill-semibold": EyeSlashIconFillSemibold,
  "semibold": EyeSlashIconSemibold,
};

export const EyeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeSlashVariants[variant as keyof typeof EyeSlashVariants]
      ?? EyeSlashVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeSlashIcon instead. */
export { EyeSlashIcon as EyeSlash };
