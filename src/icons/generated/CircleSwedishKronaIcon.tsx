import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleSwedishKronaIconLight as CircleSwedishKronaIconLightClassic, CircleSwedishKronaIconRegular as CircleSwedishKronaIconRegularClassic, CircleSwedishKronaIconSolid as CircleSwedishKronaIconSolidClassic, CircleSwedishKronaIconThin as CircleSwedishKronaIconThinClassic } from "../static/classic/c.js";
import { CircleSwedishKronaIconDefault as CircleSwedishKronaIconDefaultDuotone, CircleSwedishKronaIconLight as CircleSwedishKronaIconLightDuotone, CircleSwedishKronaIconRegular as CircleSwedishKronaIconRegularDuotone, CircleSwedishKronaIconThin as CircleSwedishKronaIconThinDuotone } from "../static/duotone/c.js";
import { CircleSwedishKronaIconLight as CircleSwedishKronaIconLightSharp, CircleSwedishKronaIconRegular as CircleSwedishKronaIconRegularSharp, CircleSwedishKronaIconSolid as CircleSwedishKronaIconSolidSharp, CircleSwedishKronaIconThin as CircleSwedishKronaIconThinSharp } from "../static/sharp/c.js";
import { CircleSwedishKronaIconLight as CircleSwedishKronaIconLightSharpDuotone, CircleSwedishKronaIconRegular as CircleSwedishKronaIconRegularSharpDuotone, CircleSwedishKronaIconSolid as CircleSwedishKronaIconSolidSharpDuotone, CircleSwedishKronaIconThin as CircleSwedishKronaIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleSwedishKronaIconLightClassic,
    "regular": CircleSwedishKronaIconRegularClassic,
    "solid": CircleSwedishKronaIconSolidClassic,
    "thin": CircleSwedishKronaIconThinClassic,
  },
  "duotone": {
    "default": CircleSwedishKronaIconDefaultDuotone,
    "light": CircleSwedishKronaIconLightDuotone,
    "regular": CircleSwedishKronaIconRegularDuotone,
    "thin": CircleSwedishKronaIconThinDuotone,
  },
  "sharp": {
    "light": CircleSwedishKronaIconLightSharp,
    "regular": CircleSwedishKronaIconRegularSharp,
    "solid": CircleSwedishKronaIconSolidSharp,
    "thin": CircleSwedishKronaIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleSwedishKronaIconLightSharpDuotone,
    "regular": CircleSwedishKronaIconRegularSharpDuotone,
    "solid": CircleSwedishKronaIconSolidSharpDuotone,
    "thin": CircleSwedishKronaIconThinSharpDuotone,
  },
};

export const CircleSwedishKronaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
