import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquarePeruvianSolesIconLight as SquarePeruvianSolesIconLightClassic, SquarePeruvianSolesIconRegular as SquarePeruvianSolesIconRegularClassic, SquarePeruvianSolesIconSolid as SquarePeruvianSolesIconSolidClassic, SquarePeruvianSolesIconThin as SquarePeruvianSolesIconThinClassic } from "../static/classic/s.js";
import { SquarePeruvianSolesIconDefault as SquarePeruvianSolesIconDefaultDuotone, SquarePeruvianSolesIconLight as SquarePeruvianSolesIconLightDuotone, SquarePeruvianSolesIconRegular as SquarePeruvianSolesIconRegularDuotone, SquarePeruvianSolesIconThin as SquarePeruvianSolesIconThinDuotone } from "../static/duotone/s.js";
import { SquarePeruvianSolesIconLight as SquarePeruvianSolesIconLightSharp, SquarePeruvianSolesIconRegular as SquarePeruvianSolesIconRegularSharp, SquarePeruvianSolesIconSolid as SquarePeruvianSolesIconSolidSharp, SquarePeruvianSolesIconThin as SquarePeruvianSolesIconThinSharp } from "../static/sharp/s.js";
import { SquarePeruvianSolesIconLight as SquarePeruvianSolesIconLightSharpDuotone, SquarePeruvianSolesIconRegular as SquarePeruvianSolesIconRegularSharpDuotone, SquarePeruvianSolesIconSolid as SquarePeruvianSolesIconSolidSharpDuotone, SquarePeruvianSolesIconThin as SquarePeruvianSolesIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquarePeruvianSolesIconLightClassic,
    "regular": SquarePeruvianSolesIconRegularClassic,
    "solid": SquarePeruvianSolesIconSolidClassic,
    "thin": SquarePeruvianSolesIconThinClassic,
  },
  "duotone": {
    "default": SquarePeruvianSolesIconDefaultDuotone,
    "light": SquarePeruvianSolesIconLightDuotone,
    "regular": SquarePeruvianSolesIconRegularDuotone,
    "thin": SquarePeruvianSolesIconThinDuotone,
  },
  "sharp": {
    "light": SquarePeruvianSolesIconLightSharp,
    "regular": SquarePeruvianSolesIconRegularSharp,
    "solid": SquarePeruvianSolesIconSolidSharp,
    "thin": SquarePeruvianSolesIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquarePeruvianSolesIconLightSharpDuotone,
    "regular": SquarePeruvianSolesIconRegularSharpDuotone,
    "solid": SquarePeruvianSolesIconSolidSharpDuotone,
    "thin": SquarePeruvianSolesIconThinSharpDuotone,
  },
};

export const SquarePeruvianSolesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
