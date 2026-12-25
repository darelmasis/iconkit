import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeruvianSolesSignIconLight as PeruvianSolesSignIconLightClassic, PeruvianSolesSignIconRegular as PeruvianSolesSignIconRegularClassic, PeruvianSolesSignIconSolid as PeruvianSolesSignIconSolidClassic, PeruvianSolesSignIconThin as PeruvianSolesSignIconThinClassic } from "../static/classic/p.js";
import { PeruvianSolesSignIconDefault as PeruvianSolesSignIconDefaultDuotone, PeruvianSolesSignIconLight as PeruvianSolesSignIconLightDuotone, PeruvianSolesSignIconRegular as PeruvianSolesSignIconRegularDuotone, PeruvianSolesSignIconThin as PeruvianSolesSignIconThinDuotone } from "../static/duotone/p.js";
import { PeruvianSolesSignIconLight as PeruvianSolesSignIconLightSharp, PeruvianSolesSignIconRegular as PeruvianSolesSignIconRegularSharp, PeruvianSolesSignIconSolid as PeruvianSolesSignIconSolidSharp, PeruvianSolesSignIconThin as PeruvianSolesSignIconThinSharp } from "../static/sharp/p.js";
import { PeruvianSolesSignIconLight as PeruvianSolesSignIconLightSharpDuotone, PeruvianSolesSignIconRegular as PeruvianSolesSignIconRegularSharpDuotone, PeruvianSolesSignIconSolid as PeruvianSolesSignIconSolidSharpDuotone, PeruvianSolesSignIconThin as PeruvianSolesSignIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeruvianSolesSignIconLightClassic,
    "regular": PeruvianSolesSignIconRegularClassic,
    "solid": PeruvianSolesSignIconSolidClassic,
    "thin": PeruvianSolesSignIconThinClassic,
  },
  "duotone": {
    "default": PeruvianSolesSignIconDefaultDuotone,
    "light": PeruvianSolesSignIconLightDuotone,
    "regular": PeruvianSolesSignIconRegularDuotone,
    "thin": PeruvianSolesSignIconThinDuotone,
  },
  "sharp": {
    "light": PeruvianSolesSignIconLightSharp,
    "regular": PeruvianSolesSignIconRegularSharp,
    "solid": PeruvianSolesSignIconSolidSharp,
    "thin": PeruvianSolesSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeruvianSolesSignIconLightSharpDuotone,
    "regular": PeruvianSolesSignIconRegularSharpDuotone,
    "solid": PeruvianSolesSignIconSolidSharpDuotone,
    "thin": PeruvianSolesSignIconThinSharpDuotone,
  },
};

export const PeruvianSolesSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
