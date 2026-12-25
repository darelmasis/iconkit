import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UmbrellaIconSemibold,
  UnderlineIconSemibold,
  UniversalAccessIconSemibold,
  UnlockIconSemibold,
  UserIconSemibold,
  UserCheckIconSemibold,
  UserMinusIconSemibold,
  UserPlusIconSemibold,
  UserTimesIconSemibold,
  UsersIconSemibold,
} from "../../../icons/static/whiteboard/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UmbrellaVariants = {
  "semibold": UmbrellaIconSemibold,
};

export const UmbrellaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbrellaVariants[variant as keyof typeof UmbrellaVariants]
      ?? UmbrellaVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbrellaIcon instead. */
export { UmbrellaIcon as Umbrella };

const UnderlineVariants = {
  "semibold": UnderlineIconSemibold,
};

export const UnderlineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnderlineVariants[variant as keyof typeof UnderlineVariants]
      ?? UnderlineVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnderlineIcon instead. */
export { UnderlineIcon as Underline };

const UniversalAccessVariants = {
  "semibold": UniversalAccessIconSemibold,
};

export const UniversalAccessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UniversalAccessVariants[variant as keyof typeof UniversalAccessVariants]
      ?? UniversalAccessVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UniversalAccessIcon instead. */
export { UniversalAccessIcon as UniversalAccess };

const UnlockVariants = {
  "semibold": UnlockIconSemibold,
};

export const UnlockIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UnlockVariants[variant as keyof typeof UnlockVariants]
      ?? UnlockVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UnlockIcon instead. */
export { UnlockIcon as Unlock };

const UserVariants = {
  "semibold": UserIconSemibold,
};

export const UserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVariants[variant as keyof typeof UserVariants]
      ?? UserVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserIcon instead. */
export { UserIcon as User };

const UserCheckVariants = {
  "semibold": UserCheckIconSemibold,
};

export const UserCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserCheckVariants[variant as keyof typeof UserCheckVariants]
      ?? UserCheckVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserCheckIcon instead. */
export { UserCheckIcon as UserCheck };

const UserMinusVariants = {
  "semibold": UserMinusIconSemibold,
};

export const UserMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserMinusVariants[variant as keyof typeof UserMinusVariants]
      ?? UserMinusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserMinusIcon instead. */
export { UserMinusIcon as UserMinus };

const UserPlusVariants = {
  "semibold": UserPlusIconSemibold,
};

export const UserPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserPlusVariants[variant as keyof typeof UserPlusVariants]
      ?? UserPlusVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserPlusIcon instead. */
export { UserPlusIcon as UserPlus };

const UserTimesVariants = {
  "semibold": UserTimesIconSemibold,
};

export const UserTimesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserTimesVariants[variant as keyof typeof UserTimesVariants]
      ?? UserTimesVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserTimesIcon instead. */
export { UserTimesIcon as UserTimes };

const UsersVariants = {
  "semibold": UsersIconSemibold,
};

export const UsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersVariants[variant as keyof typeof UsersVariants]
      ?? UsersVariants["semibold"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersIcon instead. */
export { UsersIcon as Users };
