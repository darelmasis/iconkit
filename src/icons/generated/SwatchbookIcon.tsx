import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SwatchbookIconLight as SwatchbookIconLightClassic, SwatchbookIconRegular as SwatchbookIconRegularClassic, SwatchbookIconSolid as SwatchbookIconSolidClassic, SwatchbookIconThin as SwatchbookIconThinClassic } from "../static/classic/s.js";
import { SwatchbookIconDefault as SwatchbookIconDefaultDuotone, SwatchbookIconLight as SwatchbookIconLightDuotone, SwatchbookIconRegular as SwatchbookIconRegularDuotone, SwatchbookIconThin as SwatchbookIconThinDuotone } from "../static/duotone/s.js";
import { SwatchbookIconLight as SwatchbookIconLightSharp, SwatchbookIconRegular as SwatchbookIconRegularSharp, SwatchbookIconSolid as SwatchbookIconSolidSharp, SwatchbookIconThin as SwatchbookIconThinSharp } from "../static/sharp/s.js";
import { SwatchbookIconLight as SwatchbookIconLightSharpDuotone, SwatchbookIconRegular as SwatchbookIconRegularSharpDuotone, SwatchbookIconSolid as SwatchbookIconSolidSharpDuotone, SwatchbookIconThin as SwatchbookIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SwatchbookIconLightClassic,
    "regular": SwatchbookIconRegularClassic,
    "solid": SwatchbookIconSolidClassic,
    "thin": SwatchbookIconThinClassic,
  },
  "duotone": {
    "default": SwatchbookIconDefaultDuotone,
    "light": SwatchbookIconLightDuotone,
    "regular": SwatchbookIconRegularDuotone,
    "thin": SwatchbookIconThinDuotone,
  },
  "sharp": {
    "light": SwatchbookIconLightSharp,
    "regular": SwatchbookIconRegularSharp,
    "solid": SwatchbookIconSolidSharp,
    "thin": SwatchbookIconThinSharp,
  },
  "sharp-duotone": {
    "light": SwatchbookIconLightSharpDuotone,
    "regular": SwatchbookIconRegularSharpDuotone,
    "solid": SwatchbookIconSolidSharpDuotone,
    "thin": SwatchbookIconThinSharpDuotone,
  },
};

export const SwatchbookIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
