import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  EditIconSemibold,
  EllipsisIconSemibold,
  EnvelopeIconSemibold,
  EnvelopeOpenIconSemibold,
  EqualsIconSemibold,
  ExpandIconSemibold,
  EyeIconSemibold,
  EyeSlashIconSemibold,
} from "../../../icons/static/whiteboard/e.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const EditVariants = {
  "semibold": EditIconSemibold,
};

export const EditIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EditVariants[variant as keyof typeof EditVariants]
      ?? EditVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EditIcon instead. */
export { EditIcon as Edit };

const EllipsisVariants = {
  "semibold": EllipsisIconSemibold,
};

export const EllipsisIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EllipsisVariants[variant as keyof typeof EllipsisVariants]
      ?? EllipsisVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EllipsisIcon instead. */
export { EllipsisIcon as Ellipsis };

const EnvelopeVariants = {
  "semibold": EnvelopeIconSemibold,
};

export const EnvelopeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeVariants[variant as keyof typeof EnvelopeVariants]
      ?? EnvelopeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeIcon instead. */
export { EnvelopeIcon as Envelope };

const EnvelopeOpenVariants = {
  "semibold": EnvelopeOpenIconSemibold,
};

export const EnvelopeOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EnvelopeOpenVariants[variant as keyof typeof EnvelopeOpenVariants]
      ?? EnvelopeOpenVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EnvelopeOpenIcon instead. */
export { EnvelopeOpenIcon as EnvelopeOpen };

const EqualsVariants = {
  "semibold": EqualsIconSemibold,
};

export const EqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EqualsVariants[variant as keyof typeof EqualsVariants]
      ?? EqualsVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EqualsIcon instead. */
export { EqualsIcon as Equals };

const ExpandVariants = {
  "semibold": ExpandIconSemibold,
};

export const ExpandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = ExpandVariants[variant as keyof typeof ExpandVariants]
      ?? ExpandVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use ExpandIcon instead. */
export { ExpandIcon as Expand };

const EyeVariants = {
  "semibold": EyeIconSemibold,
};

export const EyeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeVariants[variant as keyof typeof EyeVariants]
      ?? EyeVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeIcon instead. */
export { EyeIcon as Eye };

const EyeSlashVariants = {
  "semibold": EyeSlashIconSemibold,
};

export const EyeSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = EyeSlashVariants[variant as keyof typeof EyeSlashVariants]
      ?? EyeSlashVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use EyeSlashIcon instead. */
export { EyeSlashIcon as EyeSlash };
