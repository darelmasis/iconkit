import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPilotTieIconLight as UserPilotTieIconLightClassic, UserPilotTieIconRegular as UserPilotTieIconRegularClassic, UserPilotTieIconSolid as UserPilotTieIconSolidClassic, UserPilotTieIconThin as UserPilotTieIconThinClassic } from "../static/classic/u.js";
import { UserPilotTieIconDefault as UserPilotTieIconDefaultDuotone, UserPilotTieIconLight as UserPilotTieIconLightDuotone, UserPilotTieIconRegular as UserPilotTieIconRegularDuotone, UserPilotTieIconThin as UserPilotTieIconThinDuotone } from "../static/duotone/u.js";
import { UserPilotTieIconLight as UserPilotTieIconLightSharp, UserPilotTieIconRegular as UserPilotTieIconRegularSharp, UserPilotTieIconSolid as UserPilotTieIconSolidSharp, UserPilotTieIconThin as UserPilotTieIconThinSharp } from "../static/sharp/u.js";
import { UserPilotTieIconLight as UserPilotTieIconLightSharpDuotone, UserPilotTieIconRegular as UserPilotTieIconRegularSharpDuotone, UserPilotTieIconSolid as UserPilotTieIconSolidSharpDuotone, UserPilotTieIconThin as UserPilotTieIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPilotTieIconLightClassic,
    "regular": UserPilotTieIconRegularClassic,
    "solid": UserPilotTieIconSolidClassic,
    "thin": UserPilotTieIconThinClassic,
  },
  "duotone": {
    "default": UserPilotTieIconDefaultDuotone,
    "light": UserPilotTieIconLightDuotone,
    "regular": UserPilotTieIconRegularDuotone,
    "thin": UserPilotTieIconThinDuotone,
  },
  "sharp": {
    "light": UserPilotTieIconLightSharp,
    "regular": UserPilotTieIconRegularSharp,
    "solid": UserPilotTieIconSolidSharp,
    "thin": UserPilotTieIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPilotTieIconLightSharpDuotone,
    "regular": UserPilotTieIconRegularSharpDuotone,
    "solid": UserPilotTieIconSolidSharpDuotone,
    "thin": UserPilotTieIconThinSharpDuotone,
  },
};

export const UserPilotTieIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
