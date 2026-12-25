import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPilotIconLight as UserPilotIconLightClassic, UserPilotIconRegular as UserPilotIconRegularClassic, UserPilotIconSolid as UserPilotIconSolidClassic, UserPilotIconThin as UserPilotIconThinClassic } from "../static/classic/u.js";
import { UserPilotIconDefault as UserPilotIconDefaultDuotone, UserPilotIconLight as UserPilotIconLightDuotone, UserPilotIconRegular as UserPilotIconRegularDuotone, UserPilotIconThin as UserPilotIconThinDuotone } from "../static/duotone/u.js";
import { UserPilotIconLight as UserPilotIconLightSharp, UserPilotIconRegular as UserPilotIconRegularSharp, UserPilotIconSolid as UserPilotIconSolidSharp, UserPilotIconThin as UserPilotIconThinSharp } from "../static/sharp/u.js";
import { UserPilotIconLight as UserPilotIconLightSharpDuotone, UserPilotIconRegular as UserPilotIconRegularSharpDuotone, UserPilotIconSolid as UserPilotIconSolidSharpDuotone, UserPilotIconThin as UserPilotIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPilotIconLightClassic,
    "regular": UserPilotIconRegularClassic,
    "solid": UserPilotIconSolidClassic,
    "thin": UserPilotIconThinClassic,
  },
  "duotone": {
    "default": UserPilotIconDefaultDuotone,
    "light": UserPilotIconLightDuotone,
    "regular": UserPilotIconRegularDuotone,
    "thin": UserPilotIconThinDuotone,
  },
  "sharp": {
    "light": UserPilotIconLightSharp,
    "regular": UserPilotIconRegularSharp,
    "solid": UserPilotIconSolidSharp,
    "thin": UserPilotIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPilotIconLightSharpDuotone,
    "regular": UserPilotIconRegularSharpDuotone,
    "solid": UserPilotIconSolidSharpDuotone,
    "thin": UserPilotIconThinSharpDuotone,
  },
};

export const UserPilotIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
