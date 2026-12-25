import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UmbrellaIconDuoRegular,
  UmbrellaIconFillRegular,
  UmbrellaIconRegular,
  UniversalAccessIconDuoRegular,
  UniversalAccessIconFillRegular,
  UniversalAccessIconRegular,
  UserIconDuoRegular,
  UserIconFillRegular,
  UserIconRegular,
  UsersIconDuoRegular,
  UsersIconFillRegular,
  UsersIconRegular,
} from "../../../icons/static/jelly/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UmbrellaVariants = {
  "duo-regular": UmbrellaIconDuoRegular,
  "fill-regular": UmbrellaIconFillRegular,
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
  "duo-regular": UniversalAccessIconDuoRegular,
  "fill-regular": UniversalAccessIconFillRegular,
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
  "duo-regular": UserIconDuoRegular,
  "fill-regular": UserIconFillRegular,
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
  "duo-regular": UsersIconDuoRegular,
  "fill-regular": UsersIconFillRegular,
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
