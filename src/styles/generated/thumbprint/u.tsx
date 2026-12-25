import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UmbrellaIconLight,
  UniversalAccessIconLight,
  UserIconLight,
  UsersIconLight,
} from "../../../icons/static/thumbprint/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UmbrellaVariants = {
  "light": UmbrellaIconLight,
};

export const UmbrellaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbrellaVariants[variant as keyof typeof UmbrellaVariants]
      ?? UmbrellaVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbrellaIcon instead. */
export { UmbrellaIcon as Umbrella };

const UniversalAccessVariants = {
  "light": UniversalAccessIconLight,
};

export const UniversalAccessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UniversalAccessVariants[variant as keyof typeof UniversalAccessVariants]
      ?? UniversalAccessVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UniversalAccessIcon instead. */
export { UniversalAccessIcon as UniversalAccess };

const UserVariants = {
  "light": UserIconLight,
};

export const UserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVariants[variant as keyof typeof UserVariants]
      ?? UserVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserIcon instead. */
export { UserIcon as User };

const UsersVariants = {
  "light": UsersIconLight,
};

export const UsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersVariants[variant as keyof typeof UsersVariants]
      ?? UsersVariants["light"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersIcon instead. */
export { UsersIcon as Users };
