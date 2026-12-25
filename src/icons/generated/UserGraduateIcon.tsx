import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { UserGraduateIconLight as UserGraduateIconLightClassic, UserGraduateIconRegular as UserGraduateIconRegularClassic, UserGraduateIconSolid as UserGraduateIconSolidClassic, UserGraduateIconThin as UserGraduateIconThinClassic } from "../static/classic/u.js";
import { UserGraduateIconDefault as UserGraduateIconDefaultDuotone, UserGraduateIconLight as UserGraduateIconLightDuotone, UserGraduateIconRegular as UserGraduateIconRegularDuotone, UserGraduateIconThin as UserGraduateIconThinDuotone } from "../static/duotone/u.js";
import { UserGraduateIconLight as UserGraduateIconLightSharp, UserGraduateIconRegular as UserGraduateIconRegularSharp, UserGraduateIconSolid as UserGraduateIconSolidSharp, UserGraduateIconThin as UserGraduateIconThinSharp } from "../static/sharp/u.js";
import { UserGraduateIconLight as UserGraduateIconLightSharpDuotone, UserGraduateIconRegular as UserGraduateIconRegularSharpDuotone, UserGraduateIconSolid as UserGraduateIconSolidSharpDuotone, UserGraduateIconThin as UserGraduateIconThinSharpDuotone } from "../static/sharp-duotone/u.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": UserGraduateIconLightClassic,
    "regular": UserGraduateIconRegularClassic,
    "solid": UserGraduateIconSolidClassic,
    "thin": UserGraduateIconThinClassic,
  },
  "duotone": {
    "default": UserGraduateIconDefaultDuotone,
    "light": UserGraduateIconLightDuotone,
    "regular": UserGraduateIconRegularDuotone,
    "thin": UserGraduateIconThinDuotone,
  },
  "sharp": {
    "light": UserGraduateIconLightSharp,
    "regular": UserGraduateIconRegularSharp,
    "solid": UserGraduateIconSolidSharp,
    "thin": UserGraduateIconThinSharp,
  },
  "sharp-duotone": {
    "light": UserGraduateIconLightSharpDuotone,
    "regular": UserGraduateIconRegularSharpDuotone,
    "solid": UserGraduateIconSolidSharpDuotone,
    "thin": UserGraduateIconThinSharpDuotone,
  },
};

export const UserGraduateIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
