import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserRobotXmarksIconLight as UserRobotXmarksIconLightClassic, UserRobotXmarksIconRegular as UserRobotXmarksIconRegularClassic, UserRobotXmarksIconSolid as UserRobotXmarksIconSolidClassic, UserRobotXmarksIconThin as UserRobotXmarksIconThinClassic } from "../static/classic/u.js";
import { UserRobotXmarksIconDefault as UserRobotXmarksIconDefaultDuotone, UserRobotXmarksIconLight as UserRobotXmarksIconLightDuotone, UserRobotXmarksIconRegular as UserRobotXmarksIconRegularDuotone, UserRobotXmarksIconThin as UserRobotXmarksIconThinDuotone } from "../static/duotone/u.js";
import { UserRobotXmarksIconLight as UserRobotXmarksIconLightSharp, UserRobotXmarksIconRegular as UserRobotXmarksIconRegularSharp, UserRobotXmarksIconSolid as UserRobotXmarksIconSolidSharp, UserRobotXmarksIconThin as UserRobotXmarksIconThinSharp } from "../static/sharp/u.js";
import { UserRobotXmarksIconLight as UserRobotXmarksIconLightSharpDuotone, UserRobotXmarksIconRegular as UserRobotXmarksIconRegularSharpDuotone, UserRobotXmarksIconSolid as UserRobotXmarksIconSolidSharpDuotone, UserRobotXmarksIconThin as UserRobotXmarksIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserRobotXmarksIconLightClassic,
    "regular": UserRobotXmarksIconRegularClassic,
    "solid": UserRobotXmarksIconSolidClassic,
    "thin": UserRobotXmarksIconThinClassic,
  },
  "duotone": {
    "default": UserRobotXmarksIconDefaultDuotone,
    "light": UserRobotXmarksIconLightDuotone,
    "regular": UserRobotXmarksIconRegularDuotone,
    "thin": UserRobotXmarksIconThinDuotone,
  },
  "sharp": {
    "light": UserRobotXmarksIconLightSharp,
    "regular": UserRobotXmarksIconRegularSharp,
    "solid": UserRobotXmarksIconSolidSharp,
    "thin": UserRobotXmarksIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserRobotXmarksIconLightSharpDuotone,
    "regular": UserRobotXmarksIconRegularSharpDuotone,
    "solid": UserRobotXmarksIconSolidSharpDuotone,
    "thin": UserRobotXmarksIconThinSharpDuotone,
  },
};

export const UserRobotXmarksIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
