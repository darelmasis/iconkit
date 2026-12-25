import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OctagonDivideIconLight as OctagonDivideIconLightClassic, OctagonDivideIconRegular as OctagonDivideIconRegularClassic, OctagonDivideIconSolid as OctagonDivideIconSolidClassic, OctagonDivideIconThin as OctagonDivideIconThinClassic } from "../static/classic/o.js";
import { OctagonDivideIconDefault as OctagonDivideIconDefaultDuotone, OctagonDivideIconLight as OctagonDivideIconLightDuotone, OctagonDivideIconRegular as OctagonDivideIconRegularDuotone, OctagonDivideIconThin as OctagonDivideIconThinDuotone } from "../static/duotone/o.js";
import { OctagonDivideIconLight as OctagonDivideIconLightSharp, OctagonDivideIconRegular as OctagonDivideIconRegularSharp, OctagonDivideIconSolid as OctagonDivideIconSolidSharp, OctagonDivideIconThin as OctagonDivideIconThinSharp } from "../static/sharp/o.js";
import { OctagonDivideIconLight as OctagonDivideIconLightSharpDuotone, OctagonDivideIconRegular as OctagonDivideIconRegularSharpDuotone, OctagonDivideIconSolid as OctagonDivideIconSolidSharpDuotone, OctagonDivideIconThin as OctagonDivideIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OctagonDivideIconLightClassic,
    "regular": OctagonDivideIconRegularClassic,
    "solid": OctagonDivideIconSolidClassic,
    "thin": OctagonDivideIconThinClassic,
  },
  "duotone": {
    "default": OctagonDivideIconDefaultDuotone,
    "light": OctagonDivideIconLightDuotone,
    "regular": OctagonDivideIconRegularDuotone,
    "thin": OctagonDivideIconThinDuotone,
  },
  "sharp": {
    "light": OctagonDivideIconLightSharp,
    "regular": OctagonDivideIconRegularSharp,
    "solid": OctagonDivideIconSolidSharp,
    "thin": OctagonDivideIconThinSharp,
  },
  "sharp-duotone": {
    "light": OctagonDivideIconLightSharpDuotone,
    "regular": OctagonDivideIconRegularSharpDuotone,
    "solid": OctagonDivideIconSolidSharpDuotone,
    "thin": OctagonDivideIconThinSharpDuotone,
  },
};

export const OctagonDivideIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
