import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OctagonXmarkIconLight as OctagonXmarkIconLightClassic, OctagonXmarkIconRegular as OctagonXmarkIconRegularClassic, OctagonXmarkIconSolid as OctagonXmarkIconSolidClassic, OctagonXmarkIconThin as OctagonXmarkIconThinClassic } from "../static/classic/o.js";
import { OctagonXmarkIconDefault as OctagonXmarkIconDefaultDuotone, OctagonXmarkIconLight as OctagonXmarkIconLightDuotone, OctagonXmarkIconRegular as OctagonXmarkIconRegularDuotone, OctagonXmarkIconThin as OctagonXmarkIconThinDuotone } from "../static/duotone/o.js";
import { OctagonXmarkIconLight as OctagonXmarkIconLightSharp, OctagonXmarkIconRegular as OctagonXmarkIconRegularSharp, OctagonXmarkIconSolid as OctagonXmarkIconSolidSharp, OctagonXmarkIconThin as OctagonXmarkIconThinSharp } from "../static/sharp/o.js";
import { OctagonXmarkIconLight as OctagonXmarkIconLightSharpDuotone, OctagonXmarkIconRegular as OctagonXmarkIconRegularSharpDuotone, OctagonXmarkIconSolid as OctagonXmarkIconSolidSharpDuotone, OctagonXmarkIconThin as OctagonXmarkIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OctagonXmarkIconLightClassic,
    "regular": OctagonXmarkIconRegularClassic,
    "solid": OctagonXmarkIconSolidClassic,
    "thin": OctagonXmarkIconThinClassic,
  },
  "duotone": {
    "default": OctagonXmarkIconDefaultDuotone,
    "light": OctagonXmarkIconLightDuotone,
    "regular": OctagonXmarkIconRegularDuotone,
    "thin": OctagonXmarkIconThinDuotone,
  },
  "sharp": {
    "light": OctagonXmarkIconLightSharp,
    "regular": OctagonXmarkIconRegularSharp,
    "solid": OctagonXmarkIconSolidSharp,
    "thin": OctagonXmarkIconThinSharp,
  },
  "sharp-duotone": {
    "light": OctagonXmarkIconLightSharpDuotone,
    "regular": OctagonXmarkIconRegularSharpDuotone,
    "solid": OctagonXmarkIconSolidSharpDuotone,
    "thin": OctagonXmarkIconThinSharpDuotone,
  },
};

export const OctagonXmarkIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
