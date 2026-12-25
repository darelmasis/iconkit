import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserRobotIconLight as UserRobotIconLightClassic, UserRobotIconRegular as UserRobotIconRegularClassic, UserRobotIconSolid as UserRobotIconSolidClassic, UserRobotIconThin as UserRobotIconThinClassic } from "../static/classic/u.js";
import { UserRobotIconDefault as UserRobotIconDefaultDuotone, UserRobotIconLight as UserRobotIconLightDuotone, UserRobotIconRegular as UserRobotIconRegularDuotone, UserRobotIconThin as UserRobotIconThinDuotone } from "../static/duotone/u.js";
import { UserRobotIconLight as UserRobotIconLightSharp, UserRobotIconRegular as UserRobotIconRegularSharp, UserRobotIconSolid as UserRobotIconSolidSharp, UserRobotIconThin as UserRobotIconThinSharp } from "../static/sharp/u.js";
import { UserRobotIconLight as UserRobotIconLightSharpDuotone, UserRobotIconRegular as UserRobotIconRegularSharpDuotone, UserRobotIconSolid as UserRobotIconSolidSharpDuotone, UserRobotIconThin as UserRobotIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserRobotIconLightClassic,
    "regular": UserRobotIconRegularClassic,
    "solid": UserRobotIconSolidClassic,
    "thin": UserRobotIconThinClassic,
  },
  "duotone": {
    "default": UserRobotIconDefaultDuotone,
    "light": UserRobotIconLightDuotone,
    "regular": UserRobotIconRegularDuotone,
    "thin": UserRobotIconThinDuotone,
  },
  "sharp": {
    "light": UserRobotIconLightSharp,
    "regular": UserRobotIconRegularSharp,
    "solid": UserRobotIconSolidSharp,
    "thin": UserRobotIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserRobotIconLightSharpDuotone,
    "regular": UserRobotIconRegularSharpDuotone,
    "solid": UserRobotIconSolidSharpDuotone,
    "thin": UserRobotIconThinSharpDuotone,
  },
};

export const UserRobotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
