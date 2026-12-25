import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OctopusIconLight as OctopusIconLightClassic, OctopusIconRegular as OctopusIconRegularClassic, OctopusIconSolid as OctopusIconSolidClassic, OctopusIconThin as OctopusIconThinClassic } from "../static/classic/o.js";
import { OctopusIconDefault as OctopusIconDefaultDuotone, OctopusIconLight as OctopusIconLightDuotone, OctopusIconRegular as OctopusIconRegularDuotone, OctopusIconThin as OctopusIconThinDuotone } from "../static/duotone/o.js";
import { OctopusIconLight as OctopusIconLightSharp, OctopusIconRegular as OctopusIconRegularSharp, OctopusIconSolid as OctopusIconSolidSharp, OctopusIconThin as OctopusIconThinSharp } from "../static/sharp/o.js";
import { OctopusIconLight as OctopusIconLightSharpDuotone, OctopusIconRegular as OctopusIconRegularSharpDuotone, OctopusIconSolid as OctopusIconSolidSharpDuotone, OctopusIconThin as OctopusIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OctopusIconLightClassic,
    "regular": OctopusIconRegularClassic,
    "solid": OctopusIconSolidClassic,
    "thin": OctopusIconThinClassic,
  },
  "duotone": {
    "default": OctopusIconDefaultDuotone,
    "light": OctopusIconLightDuotone,
    "regular": OctopusIconRegularDuotone,
    "thin": OctopusIconThinDuotone,
  },
  "sharp": {
    "light": OctopusIconLightSharp,
    "regular": OctopusIconRegularSharp,
    "solid": OctopusIconSolidSharp,
    "thin": OctopusIconThinSharp,
  },
  "sharp-duotone": {
    "light": OctopusIconLightSharpDuotone,
    "regular": OctopusIconRegularSharpDuotone,
    "solid": OctopusIconSolidSharpDuotone,
    "thin": OctopusIconThinSharpDuotone,
  },
};

export const OctopusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
