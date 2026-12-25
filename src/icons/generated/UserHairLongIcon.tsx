import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserHairLongIconLight as UserHairLongIconLightClassic, UserHairLongIconRegular as UserHairLongIconRegularClassic, UserHairLongIconSolid as UserHairLongIconSolidClassic, UserHairLongIconThin as UserHairLongIconThinClassic } from "../static/classic/u.js";
import { UserHairLongIconDefault as UserHairLongIconDefaultDuotone, UserHairLongIconLight as UserHairLongIconLightDuotone, UserHairLongIconRegular as UserHairLongIconRegularDuotone, UserHairLongIconThin as UserHairLongIconThinDuotone } from "../static/duotone/u.js";
import { UserHairLongIconSolid as UserHairLongIconSolidMosaic } from "../static/mosaic/u.js";
import { UserHairLongIconLight as UserHairLongIconLightSharp, UserHairLongIconRegular as UserHairLongIconRegularSharp, UserHairLongIconSolid as UserHairLongIconSolidSharp, UserHairLongIconThin as UserHairLongIconThinSharp } from "../static/sharp/u.js";
import { UserHairLongIconLight as UserHairLongIconLightSharpDuotone, UserHairLongIconRegular as UserHairLongIconRegularSharpDuotone, UserHairLongIconSolid as UserHairLongIconSolidSharpDuotone, UserHairLongIconThin as UserHairLongIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserHairLongIconLightClassic,
    "regular": UserHairLongIconRegularClassic,
    "solid": UserHairLongIconSolidClassic,
    "thin": UserHairLongIconThinClassic,
  },
  "duotone": {
    "default": UserHairLongIconDefaultDuotone,
    "light": UserHairLongIconLightDuotone,
    "regular": UserHairLongIconRegularDuotone,
    "thin": UserHairLongIconThinDuotone,
  },
  "mosaic": {
    "solid": UserHairLongIconSolidMosaic,
  },
  "sharp": {
    "light": UserHairLongIconLightSharp,
    "regular": UserHairLongIconRegularSharp,
    "solid": UserHairLongIconSolidSharp,
    "thin": UserHairLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserHairLongIconLightSharpDuotone,
    "regular": UserHairLongIconRegularSharpDuotone,
    "solid": UserHairLongIconSolidSharpDuotone,
    "thin": UserHairLongIconThinSharpDuotone,
  },
};

export const UserHairLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
