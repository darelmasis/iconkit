import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Icon360DegreesIconLight as Icon360DegreesIconLightClassic, Icon360DegreesIconRegular as Icon360DegreesIconRegularClassic, Icon360DegreesIconSolid as Icon360DegreesIconSolidClassic, Icon360DegreesIconThin as Icon360DegreesIconThinClassic } from "../static/classic/symbols.js";
import { Icon360DegreesIconDefault as Icon360DegreesIconDefaultDuotone, Icon360DegreesIconLight as Icon360DegreesIconLightDuotone, Icon360DegreesIconRegular as Icon360DegreesIconRegularDuotone, Icon360DegreesIconThin as Icon360DegreesIconThinDuotone } from "../static/duotone/symbols.js";
import { Icon360DegreesIconLight as Icon360DegreesIconLightSharp, Icon360DegreesIconRegular as Icon360DegreesIconRegularSharp, Icon360DegreesIconSolid as Icon360DegreesIconSolidSharp, Icon360DegreesIconThin as Icon360DegreesIconThinSharp } from "../static/sharp/symbols.js";
import { Icon360DegreesIconLight as Icon360DegreesIconLightSharpDuotone, Icon360DegreesIconRegular as Icon360DegreesIconRegularSharpDuotone, Icon360DegreesIconSolid as Icon360DegreesIconSolidSharpDuotone, Icon360DegreesIconThin as Icon360DegreesIconThinSharpDuotone } from "../static/sharp-duotone/symbols.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Icon360DegreesIconLightClassic,
    "regular": Icon360DegreesIconRegularClassic,
    "solid": Icon360DegreesIconSolidClassic,
    "thin": Icon360DegreesIconThinClassic,
  },
  "duotone": {
    "default": Icon360DegreesIconDefaultDuotone,
    "light": Icon360DegreesIconLightDuotone,
    "regular": Icon360DegreesIconRegularDuotone,
    "thin": Icon360DegreesIconThinDuotone,
  },
  "sharp": {
    "light": Icon360DegreesIconLightSharp,
    "regular": Icon360DegreesIconRegularSharp,
    "solid": Icon360DegreesIconSolidSharp,
    "thin": Icon360DegreesIconThinSharp,
  },
  "sharp-duotone": {
    "light": Icon360DegreesIconLightSharpDuotone,
    "regular": Icon360DegreesIconRegularSharpDuotone,
    "solid": Icon360DegreesIconSolidSharpDuotone,
    "thin": Icon360DegreesIconThinSharpDuotone,
  },
};

export const Icon360DegreesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
