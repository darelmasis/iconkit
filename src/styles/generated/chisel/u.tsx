import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UmbrellaIconRegular,
  UniversalAccessIconRegular,
  UserIconRegular,
  UsersIconRegular,
} from "../../../icons/static/chisel/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UmbrellaVariants = {
  "regular": UmbrellaIconRegular,
};

export const UmbrellaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbrellaVariants[variant as keyof typeof UmbrellaVariants]
      ?? UmbrellaVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbrellaIcon instead. */
export { UmbrellaIcon as Umbrella };

const UniversalAccessVariants = {
  "regular": UniversalAccessIconRegular,
};

export const UniversalAccessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UniversalAccessVariants[variant as keyof typeof UniversalAccessVariants]
      ?? UniversalAccessVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UniversalAccessIcon instead. */
export { UniversalAccessIcon as UniversalAccess };

const UserVariants = {
  "regular": UserIconRegular,
};

export const UserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVariants[variant as keyof typeof UserVariants]
      ?? UserVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserIcon instead. */
export { UserIcon as User };

const UsersVariants = {
  "regular": UsersIconRegular,
};

export const UsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersVariants[variant as keyof typeof UsersVariants]
      ?? UsersVariants["regular"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersIcon instead. */
export { UsersIcon as Users };
