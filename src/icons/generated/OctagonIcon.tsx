import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OctagonIconLight as OctagonIconLightClassic, OctagonIconRegular as OctagonIconRegularClassic, OctagonIconSolid as OctagonIconSolidClassic, OctagonIconThin as OctagonIconThinClassic } from "../static/classic/o.js";
import { OctagonIconLight as OctagonIconLightDuotone, OctagonIconRegular as OctagonIconRegularDuotone, OctagonIconThin as OctagonIconThinDuotone } from "../static/duotone/o.js";
import { OctagonIconLight as OctagonIconLightSharp, OctagonIconRegular as OctagonIconRegularSharp, OctagonIconSolid as OctagonIconSolidSharp, OctagonIconThin as OctagonIconThinSharp } from "../static/sharp/o.js";
import { OctagonIconLight as OctagonIconLightSharpDuotone, OctagonIconRegular as OctagonIconRegularSharpDuotone, OctagonIconThin as OctagonIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OctagonIconLightClassic,
    "regular": OctagonIconRegularClassic,
    "solid": OctagonIconSolidClassic,
    "thin": OctagonIconThinClassic,
  },
  "duotone": {
    "light": OctagonIconLightDuotone,
    "regular": OctagonIconRegularDuotone,
    "thin": OctagonIconThinDuotone,
  },
  "sharp": {
    "light": OctagonIconLightSharp,
    "regular": OctagonIconRegularSharp,
    "solid": OctagonIconSolidSharp,
    "thin": OctagonIconThinSharp,
  },
  "sharp-duotone": {
    "light": OctagonIconLightSharpDuotone,
    "regular": OctagonIconRegularSharpDuotone,
    "thin": OctagonIconThinSharpDuotone,
  },
};

export const OctagonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
