import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPilotTieHairLongIconLight as UserPilotTieHairLongIconLightClassic, UserPilotTieHairLongIconRegular as UserPilotTieHairLongIconRegularClassic, UserPilotTieHairLongIconSolid as UserPilotTieHairLongIconSolidClassic, UserPilotTieHairLongIconThin as UserPilotTieHairLongIconThinClassic } from "../static/classic/u.js";
import { UserPilotTieHairLongIconDefault as UserPilotTieHairLongIconDefaultDuotone, UserPilotTieHairLongIconLight as UserPilotTieHairLongIconLightDuotone, UserPilotTieHairLongIconRegular as UserPilotTieHairLongIconRegularDuotone, UserPilotTieHairLongIconThin as UserPilotTieHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserPilotTieHairLongIconLight as UserPilotTieHairLongIconLightSharp, UserPilotTieHairLongIconRegular as UserPilotTieHairLongIconRegularSharp, UserPilotTieHairLongIconSolid as UserPilotTieHairLongIconSolidSharp, UserPilotTieHairLongIconThin as UserPilotTieHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserPilotTieHairLongIconLight as UserPilotTieHairLongIconLightSharpDuotone, UserPilotTieHairLongIconRegular as UserPilotTieHairLongIconRegularSharpDuotone, UserPilotTieHairLongIconSolid as UserPilotTieHairLongIconSolidSharpDuotone, UserPilotTieHairLongIconThin as UserPilotTieHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPilotTieHairLongIconLightClassic,
    "regular": UserPilotTieHairLongIconRegularClassic,
    "solid": UserPilotTieHairLongIconSolidClassic,
    "thin": UserPilotTieHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserPilotTieHairLongIconDefaultDuotone,
    "light": UserPilotTieHairLongIconLightDuotone,
    "regular": UserPilotTieHairLongIconRegularDuotone,
    "thin": UserPilotTieHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserPilotTieHairLongIconLightSharp,
    "regular": UserPilotTieHairLongIconRegularSharp,
    "solid": UserPilotTieHairLongIconSolidSharp,
    "thin": UserPilotTieHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPilotTieHairLongIconLightSharpDuotone,
    "regular": UserPilotTieHairLongIconRegularSharpDuotone,
    "solid": UserPilotTieHairLongIconSolidSharpDuotone,
    "thin": UserPilotTieHairLongIconThinSharpDuotone,
  },
};

export const UserPilotTieHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
