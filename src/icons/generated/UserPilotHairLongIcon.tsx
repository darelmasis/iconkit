import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPilotHairLongIconLight as UserPilotHairLongIconLightClassic, UserPilotHairLongIconRegular as UserPilotHairLongIconRegularClassic, UserPilotHairLongIconSolid as UserPilotHairLongIconSolidClassic, UserPilotHairLongIconThin as UserPilotHairLongIconThinClassic } from "../static/classic/u.js";
import { UserPilotHairLongIconDefault as UserPilotHairLongIconDefaultDuotone, UserPilotHairLongIconLight as UserPilotHairLongIconLightDuotone, UserPilotHairLongIconRegular as UserPilotHairLongIconRegularDuotone, UserPilotHairLongIconThin as UserPilotHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserPilotHairLongIconLight as UserPilotHairLongIconLightSharp, UserPilotHairLongIconRegular as UserPilotHairLongIconRegularSharp, UserPilotHairLongIconSolid as UserPilotHairLongIconSolidSharp, UserPilotHairLongIconThin as UserPilotHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserPilotHairLongIconLight as UserPilotHairLongIconLightSharpDuotone, UserPilotHairLongIconRegular as UserPilotHairLongIconRegularSharpDuotone, UserPilotHairLongIconSolid as UserPilotHairLongIconSolidSharpDuotone, UserPilotHairLongIconThin as UserPilotHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPilotHairLongIconLightClassic,
    "regular": UserPilotHairLongIconRegularClassic,
    "solid": UserPilotHairLongIconSolidClassic,
    "thin": UserPilotHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserPilotHairLongIconDefaultDuotone,
    "light": UserPilotHairLongIconLightDuotone,
    "regular": UserPilotHairLongIconRegularDuotone,
    "thin": UserPilotHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserPilotHairLongIconLightSharp,
    "regular": UserPilotHairLongIconRegularSharp,
    "solid": UserPilotHairLongIconSolidSharp,
    "thin": UserPilotHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPilotHairLongIconLightSharpDuotone,
    "regular": UserPilotHairLongIconRegularSharpDuotone,
    "solid": UserPilotHairLongIconSolidSharpDuotone,
    "thin": UserPilotHairLongIconThinSharpDuotone,
  },
};

export const UserPilotHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
