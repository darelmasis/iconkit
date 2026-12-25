import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SwedishKronaSignIconLight as SwedishKronaSignIconLightClassic, SwedishKronaSignIconRegular as SwedishKronaSignIconRegularClassic, SwedishKronaSignIconSolid as SwedishKronaSignIconSolidClassic, SwedishKronaSignIconThin as SwedishKronaSignIconThinClassic } from "../static/classic/s.js";
import { SwedishKronaSignIconDefault as SwedishKronaSignIconDefaultDuotone, SwedishKronaSignIconLight as SwedishKronaSignIconLightDuotone, SwedishKronaSignIconRegular as SwedishKronaSignIconRegularDuotone, SwedishKronaSignIconThin as SwedishKronaSignIconThinDuotone } from "../static/duotone/s.js";
import { SwedishKronaSignIconLight as SwedishKronaSignIconLightSharp, SwedishKronaSignIconRegular as SwedishKronaSignIconRegularSharp, SwedishKronaSignIconSolid as SwedishKronaSignIconSolidSharp, SwedishKronaSignIconThin as SwedishKronaSignIconThinSharp } from "../static/sharp/s.js";
import { SwedishKronaSignIconLight as SwedishKronaSignIconLightSharpDuotone, SwedishKronaSignIconRegular as SwedishKronaSignIconRegularSharpDuotone, SwedishKronaSignIconSolid as SwedishKronaSignIconSolidSharpDuotone, SwedishKronaSignIconThin as SwedishKronaSignIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SwedishKronaSignIconLightClassic,
    "regular": SwedishKronaSignIconRegularClassic,
    "solid": SwedishKronaSignIconSolidClassic,
    "thin": SwedishKronaSignIconThinClassic,
  },
  "duotone": {
    "default": SwedishKronaSignIconDefaultDuotone,
    "light": SwedishKronaSignIconLightDuotone,
    "regular": SwedishKronaSignIconRegularDuotone,
    "thin": SwedishKronaSignIconThinDuotone,
  },
  "sharp": {
    "light": SwedishKronaSignIconLightSharp,
    "regular": SwedishKronaSignIconRegularSharp,
    "solid": SwedishKronaSignIconSolidSharp,
    "thin": SwedishKronaSignIconThinSharp,
  },
  "sharp-duotone": {
    "light": SwedishKronaSignIconLightSharpDuotone,
    "regular": SwedishKronaSignIconRegularSharpDuotone,
    "solid": SwedishKronaSignIconSolidSharpDuotone,
    "thin": SwedishKronaSignIconThinSharpDuotone,
  },
};

export const SwedishKronaSignIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
