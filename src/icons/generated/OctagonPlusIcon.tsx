import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { OctagonPlusIconLight as OctagonPlusIconLightClassic, OctagonPlusIconRegular as OctagonPlusIconRegularClassic, OctagonPlusIconSolid as OctagonPlusIconSolidClassic, OctagonPlusIconThin as OctagonPlusIconThinClassic } from "../static/classic/o.js";
import { OctagonPlusIconDefault as OctagonPlusIconDefaultDuotone, OctagonPlusIconLight as OctagonPlusIconLightDuotone, OctagonPlusIconRegular as OctagonPlusIconRegularDuotone, OctagonPlusIconThin as OctagonPlusIconThinDuotone } from "../static/duotone/o.js";
import { OctagonPlusIconLight as OctagonPlusIconLightSharp, OctagonPlusIconRegular as OctagonPlusIconRegularSharp, OctagonPlusIconSolid as OctagonPlusIconSolidSharp, OctagonPlusIconThin as OctagonPlusIconThinSharp } from "../static/sharp/o.js";
import { OctagonPlusIconLight as OctagonPlusIconLightSharpDuotone, OctagonPlusIconRegular as OctagonPlusIconRegularSharpDuotone, OctagonPlusIconSolid as OctagonPlusIconSolidSharpDuotone, OctagonPlusIconThin as OctagonPlusIconThinSharpDuotone } from "../static/sharp-duotone/o.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": OctagonPlusIconLightClassic,
    "regular": OctagonPlusIconRegularClassic,
    "solid": OctagonPlusIconSolidClassic,
    "thin": OctagonPlusIconThinClassic,
  },
  "duotone": {
    "default": OctagonPlusIconDefaultDuotone,
    "light": OctagonPlusIconLightDuotone,
    "regular": OctagonPlusIconRegularDuotone,
    "thin": OctagonPlusIconThinDuotone,
  },
  "sharp": {
    "light": OctagonPlusIconLightSharp,
    "regular": OctagonPlusIconRegularSharp,
    "solid": OctagonPlusIconSolidSharp,
    "thin": OctagonPlusIconThinSharp,
  },
  "sharp-duotone": {
    "light": OctagonPlusIconLightSharpDuotone,
    "regular": OctagonPlusIconRegularSharpDuotone,
    "solid": OctagonPlusIconSolidSharpDuotone,
    "thin": OctagonPlusIconThinSharpDuotone,
  },
};

export const OctagonPlusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
