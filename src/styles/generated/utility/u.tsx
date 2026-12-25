import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UmbrellaIconDuoSemibold,
  UmbrellaIconFillSemibold,
  UmbrellaIconSemibold,
  UnderlineIconDuoSemibold,
  UnderlineIconFillSemibold,
  UnderlineIconSemibold,
  UniversalAccessIconDuoSemibold,
  UniversalAccessIconFillSemibold,
  UniversalAccessIconSemibold,
  UnlockIconDuoSemibold,
  UnlockIconFillSemibold,
  UnlockIconSemibold,
  UserIconDuoSemibold,
  UserIconFillSemibold,
  UserIconSemibold,
  UserCheckIconDuoSemibold,
  UserCheckIconFillSemibold,
  UserCheckIconSemibold,
  UserMinusIconDuoSemibold,
  UserMinusIconFillSemibold,
  UserMinusIconSemibold,
  UserPlusIconDuoSemibold,
  UserPlusIconFillSemibold,
  UserPlusIconSemibold,
  UserTimesIconDuoSemibold,
  UserTimesIconFillSemibold,
  UserTimesIconSemibold,
  UsersIconDuoSemibold,
  UsersIconFillSemibold,
  UsersIconSemibold,
} from "../../../icons/static/utility/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UmbrellaVariants = {
  "duo-semibold": UmbrellaIconDuoSemibold,
  "fill-semibold": UmbrellaIconFillSemibold,
  "semibold": UmbrellaIconSemibold,
};

export const UmbrellaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbrellaVariants[variant as keyof typeof UmbrellaVariants]
      ?? UmbrellaVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbrellaIcon instead. */
export { UmbrellaIcon as Umbrella };

const UnderlineVariants = {
  "duo-semibold": UnderlineIconDuoSemibold,
  "fill-semibold": UnderlineIconFillSemibold,
  "semibold": UnderlineIconSemibold,
};

export const UnderlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnderlineVariants[variant as keyof typeof UnderlineVariants]
      ?? UnderlineVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnderlineIcon instead. */
export { UnderlineIcon as Underline };

const UniversalAccessVariants = {
  "duo-semibold": UniversalAccessIconDuoSemibold,
  "fill-semibold": UniversalAccessIconFillSemibold,
  "semibold": UniversalAccessIconSemibold,
};

export const UniversalAccessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UniversalAccessVariants[variant as keyof typeof UniversalAccessVariants]
      ?? UniversalAccessVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UniversalAccessIcon instead. */
export { UniversalAccessIcon as UniversalAccess };

const UnlockVariants = {
  "duo-semibold": UnlockIconDuoSemibold,
  "fill-semibold": UnlockIconFillSemibold,
  "semibold": UnlockIconSemibold,
};

export const UnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnlockVariants[variant as keyof typeof UnlockVariants]
      ?? UnlockVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnlockIcon instead. */
export { UnlockIcon as Unlock };

const UserVariants = {
  "duo-semibold": UserIconDuoSemibold,
  "fill-semibold": UserIconFillSemibold,
  "semibold": UserIconSemibold,
};

export const UserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVariants[variant as keyof typeof UserVariants]
      ?? UserVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserIcon instead. */
export { UserIcon as User };

const UserCheckVariants = {
  "duo-semibold": UserCheckIconDuoSemibold,
  "fill-semibold": UserCheckIconFillSemibold,
  "semibold": UserCheckIconSemibold,
};

export const UserCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserCheckVariants[variant as keyof typeof UserCheckVariants]
      ?? UserCheckVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserCheckIcon instead. */
export { UserCheckIcon as UserCheck };

const UserMinusVariants = {
  "duo-semibold": UserMinusIconDuoSemibold,
  "fill-semibold": UserMinusIconFillSemibold,
  "semibold": UserMinusIconSemibold,
};

export const UserMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserMinusVariants[variant as keyof typeof UserMinusVariants]
      ?? UserMinusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserMinusIcon instead. */
export { UserMinusIcon as UserMinus };

const UserPlusVariants = {
  "duo-semibold": UserPlusIconDuoSemibold,
  "fill-semibold": UserPlusIconFillSemibold,
  "semibold": UserPlusIconSemibold,
};

export const UserPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPlusVariants[variant as keyof typeof UserPlusVariants]
      ?? UserPlusVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPlusIcon instead. */
export { UserPlusIcon as UserPlus };

const UserTimesVariants = {
  "duo-semibold": UserTimesIconDuoSemibold,
  "fill-semibold": UserTimesIconFillSemibold,
  "semibold": UserTimesIconSemibold,
};

export const UserTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserTimesVariants[variant as keyof typeof UserTimesVariants]
      ?? UserTimesVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserTimesIcon instead. */
export { UserTimesIcon as UserTimes };

const UsersVariants = {
  "duo-semibold": UsersIconDuoSemibold,
  "fill-semibold": UsersIconFillSemibold,
  "semibold": UsersIconSemibold,
};

export const UsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersVariants[variant as keyof typeof UsersVariants]
      ?? UsersVariants["duo-semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersIcon instead. */
export { UsersIcon as Users };
