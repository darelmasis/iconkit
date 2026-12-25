import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GuaraniSignIconLight as GuaraniSignIconLightClassic, GuaraniSignIconRegular as GuaraniSignIconRegularClassic, GuaraniSignIconSolid as GuaraniSignIconSolidClassic, GuaraniSignIconThin as GuaraniSignIconThinClassic } from "../static/classic/g.js";
import { GuaraniSignIconDefault as GuaraniSignIconDefaultDuotone, GuaraniSignIconLight as GuaraniSignIconLightDuotone, GuaraniSignIconRegular as GuaraniSignIconRegularDuotone, GuaraniSignIconThin as GuaraniSignIconThinDuotone } from "../static/duotone/g.js";
import { GuaraniSignIconLight as GuaraniSignIconLightSharp, GuaraniSignIconRegular as GuaraniSignIconRegularSharp, GuaraniSignIconSolid as GuaraniSignIconSolidSharp, GuaraniSignIconThin as GuaraniSignIconThinSharp } from "../static/sharp/g.js";
import { GuaraniSignIconLight as GuaraniSignIconLightSharpDuotone, GuaraniSignIconRegular as GuaraniSignIconRegularSharpDuotone, GuaraniSignIconSolid as GuaraniSignIconSolidSharpDuotone, GuaraniSignIconThin as GuaraniSignIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GuaraniSignIconLightClassic,
    "regular": GuaraniSignIconRegularClassic,
    "solid": GuaraniSignIconSolidClassic,
    "thin": GuaraniSignIconThinClassic,
  },
  "duotone": {
    "default": GuaraniSignIconDefaultDuotone,
    "light": GuaraniSignIconLightDuotone,
    "regular": GuaraniSignIconRegularDuotone,
    "thin": GuaraniSignIconThinDuotone,
  },
  "sharp": {
    "light": GuaraniSignIconLightSharp,
    "regular": GuaraniSignIconRegularSharp,
    "solid": GuaraniSignIconSolidSharp,
    "thin": GuaraniSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": GuaraniSignIconLightSharpDuotone,
    "regular": GuaraniSignIconRegularSharpDuotone,
    "solid": GuaraniSignIconSolidSharpDuotone,
    "thin": GuaraniSignIconThinSharpDuotone,
  },
};

export const GuaraniSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
