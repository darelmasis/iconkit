import { forwardRef } from "react";
import type { IconProps } from "../../../core/icon.types.js";
import {
  UTurnUpLeftIconThin,
  UTurnUpRightIconThin,
  UmbrellaIconThin,
  UniversalAccessIconThin,
  UserIconThin,
  UsersIconThin,
} from "../../../icons/static/graphite/u.js";

type StyleIconProps = Omit<IconProps, "iconStyle">;

const UTurnUpLeftVariants = {
  "thin": UTurnUpLeftIconThin,
};

export const UTurnUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnUpLeftVariants[variant as keyof typeof UTurnUpLeftVariants]
      ?? UTurnUpLeftVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnUpLeftIcon instead. */
export { UTurnUpLeftIcon as UTurnUpLeft };

const UTurnUpRightVariants = {
  "thin": UTurnUpRightIconThin,
};

export const UTurnUpRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UTurnUpRightVariants[variant as keyof typeof UTurnUpRightVariants]
      ?? UTurnUpRightVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UTurnUpRightIcon instead. */
export { UTurnUpRightIcon as UTurnUpRight };

const UmbrellaVariants = {
  "thin": UmbrellaIconThin,
};

export const UmbrellaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UmbrellaVariants[variant as keyof typeof UmbrellaVariants]
      ?? UmbrellaVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UmbrellaIcon instead. */
export { UmbrellaIcon as Umbrella };

const UniversalAccessVariants = {
  "thin": UniversalAccessIconThin,
};

export const UniversalAccessIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UniversalAccessVariants[variant as keyof typeof UniversalAccessVariants]
      ?? UniversalAccessVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UniversalAccessIcon instead. */
export { UniversalAccessIcon as UniversalAccess };

const UserVariants = {
  "thin": UserIconThin,
};

export const UserIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UserVariants[variant as keyof typeof UserVariants]
      ?? UserVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UserIcon instead. */
export { UserIcon as User };

const UsersVariants = {
  "thin": UsersIconThin,
};

export const UsersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, StyleIconProps>(
  ({ variant, ...props }, ref) => {
    const Icon = UsersVariants[variant as keyof typeof UsersVariants]
      ?? UsersVariants["thin"];
    return <Icon {...props} ref={ref} />;
  },
);

/** @deprecated Use UsersIcon instead. */
export { UsersIcon as Users };
