import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserPoliceHairLongIconLight as UserPoliceHairLongIconLightClassic, UserPoliceHairLongIconRegular as UserPoliceHairLongIconRegularClassic, UserPoliceHairLongIconSolid as UserPoliceHairLongIconSolidClassic, UserPoliceHairLongIconThin as UserPoliceHairLongIconThinClassic } from "../static/classic/u.js";
import { UserPoliceHairLongIconDefault as UserPoliceHairLongIconDefaultDuotone, UserPoliceHairLongIconLight as UserPoliceHairLongIconLightDuotone, UserPoliceHairLongIconRegular as UserPoliceHairLongIconRegularDuotone, UserPoliceHairLongIconThin as UserPoliceHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserPoliceHairLongIconLight as UserPoliceHairLongIconLightSharp, UserPoliceHairLongIconRegular as UserPoliceHairLongIconRegularSharp, UserPoliceHairLongIconSolid as UserPoliceHairLongIconSolidSharp, UserPoliceHairLongIconThin as UserPoliceHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserPoliceHairLongIconLight as UserPoliceHairLongIconLightSharpDuotone, UserPoliceHairLongIconRegular as UserPoliceHairLongIconRegularSharpDuotone, UserPoliceHairLongIconSolid as UserPoliceHairLongIconSolidSharpDuotone, UserPoliceHairLongIconThin as UserPoliceHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserPoliceHairLongIconLightClassic,
    "regular": UserPoliceHairLongIconRegularClassic,
    "solid": UserPoliceHairLongIconSolidClassic,
    "thin": UserPoliceHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserPoliceHairLongIconDefaultDuotone,
    "light": UserPoliceHairLongIconLightDuotone,
    "regular": UserPoliceHairLongIconRegularDuotone,
    "thin": UserPoliceHairLongIconThinDuotone,
  },
  "sharp": {
    "light": UserPoliceHairLongIconLightSharp,
    "regular": UserPoliceHairLongIconRegularSharp,
    "solid": UserPoliceHairLongIconSolidSharp,
    "thin": UserPoliceHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserPoliceHairLongIconLightSharpDuotone,
    "regular": UserPoliceHairLongIconRegularSharpDuotone,
    "solid": UserPoliceHairLongIconSolidSharpDuotone,
    "thin": UserPoliceHairLongIconThinSharpDuotone,
  },
};

export const UserPoliceHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
