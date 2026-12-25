import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CirclePeruvianSolesIconLight as CirclePeruvianSolesIconLightClassic, CirclePeruvianSolesIconRegular as CirclePeruvianSolesIconRegularClassic, CirclePeruvianSolesIconSolid as CirclePeruvianSolesIconSolidClassic, CirclePeruvianSolesIconThin as CirclePeruvianSolesIconThinClassic } from "../static/classic/c.js";
import { CirclePeruvianSolesIconDefault as CirclePeruvianSolesIconDefaultDuotone, CirclePeruvianSolesIconLight as CirclePeruvianSolesIconLightDuotone, CirclePeruvianSolesIconRegular as CirclePeruvianSolesIconRegularDuotone, CirclePeruvianSolesIconThin as CirclePeruvianSolesIconThinDuotone } from "../static/duotone/c.js";
import { CirclePeruvianSolesIconLight as CirclePeruvianSolesIconLightSharp, CirclePeruvianSolesIconRegular as CirclePeruvianSolesIconRegularSharp, CirclePeruvianSolesIconSolid as CirclePeruvianSolesIconSolidSharp, CirclePeruvianSolesIconThin as CirclePeruvianSolesIconThinSharp } from "../static/sharp/c.js";
import { CirclePeruvianSolesIconLight as CirclePeruvianSolesIconLightSharpDuotone, CirclePeruvianSolesIconRegular as CirclePeruvianSolesIconRegularSharpDuotone, CirclePeruvianSolesIconSolid as CirclePeruvianSolesIconSolidSharpDuotone, CirclePeruvianSolesIconThin as CirclePeruvianSolesIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CirclePeruvianSolesIconLightClassic,
    "regular": CirclePeruvianSolesIconRegularClassic,
    "solid": CirclePeruvianSolesIconSolidClassic,
    "thin": CirclePeruvianSolesIconThinClassic,
  },
  "duotone": {
    "default": CirclePeruvianSolesIconDefaultDuotone,
    "light": CirclePeruvianSolesIconLightDuotone,
    "regular": CirclePeruvianSolesIconRegularDuotone,
    "thin": CirclePeruvianSolesIconThinDuotone,
  },
  "sharp": {
    "light": CirclePeruvianSolesIconLightSharp,
    "regular": CirclePeruvianSolesIconRegularSharp,
    "solid": CirclePeruvianSolesIconSolidSharp,
    "thin": CirclePeruvianSolesIconThinSharp,
  },
  "sharp-duotone": {
    "light": CirclePeruvianSolesIconLightSharpDuotone,
    "regular": CirclePeruvianSolesIconRegularSharpDuotone,
    "solid": CirclePeruvianSolesIconSolidSharpDuotone,
    "thin": CirclePeruvianSolesIconThinSharpDuotone,
  },
};

export const CirclePeruvianSolesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
