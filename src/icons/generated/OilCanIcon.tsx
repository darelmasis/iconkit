import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OilCanIconLight as OilCanIconLightClassic, OilCanIconRegular as OilCanIconRegularClassic, OilCanIconSolid as OilCanIconSolidClassic, OilCanIconThin as OilCanIconThinClassic } from "../static/classic/o.js";
import { OilCanIconDefault as OilCanIconDefaultDuotone, OilCanIconLight as OilCanIconLightDuotone, OilCanIconRegular as OilCanIconRegularDuotone, OilCanIconThin as OilCanIconThinDuotone } from "../static/duotone/o.js";
import { OilCanIconLight as OilCanIconLightSharp, OilCanIconRegular as OilCanIconRegularSharp, OilCanIconSolid as OilCanIconSolidSharp, OilCanIconThin as OilCanIconThinSharp } from "../static/sharp/o.js";
import { OilCanIconLight as OilCanIconLightSharpDuotone, OilCanIconRegular as OilCanIconRegularSharpDuotone, OilCanIconSolid as OilCanIconSolidSharpDuotone, OilCanIconThin as OilCanIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OilCanIconLightClassic,
    "regular": OilCanIconRegularClassic,
    "solid": OilCanIconSolidClassic,
    "thin": OilCanIconThinClassic,
  },
  "duotone": {
    "default": OilCanIconDefaultDuotone,
    "light": OilCanIconLightDuotone,
    "regular": OilCanIconRegularDuotone,
    "thin": OilCanIconThinDuotone,
  },
  "sharp": {
    "light": OilCanIconLightSharp,
    "regular": OilCanIconRegularSharp,
    "solid": OilCanIconSolidSharp,
    "thin": OilCanIconThinSharp,
  },
  "sharp-duotone": {
    "light": OilCanIconLightSharpDuotone,
    "regular": OilCanIconRegularSharpDuotone,
    "solid": OilCanIconSolidSharpDuotone,
    "thin": OilCanIconThinSharpDuotone,
  },
};

export const OilCanIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
