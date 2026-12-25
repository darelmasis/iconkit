import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RectangleVideoOnDemandIconLight as RectangleVideoOnDemandIconLightClassic, RectangleVideoOnDemandIconRegular as RectangleVideoOnDemandIconRegularClassic, RectangleVideoOnDemandIconSolid as RectangleVideoOnDemandIconSolidClassic, RectangleVideoOnDemandIconThin as RectangleVideoOnDemandIconThinClassic } from "../static/classic/r.js";
import { RectangleVideoOnDemandIconDefault as RectangleVideoOnDemandIconDefaultDuotone, RectangleVideoOnDemandIconLight as RectangleVideoOnDemandIconLightDuotone, RectangleVideoOnDemandIconRegular as RectangleVideoOnDemandIconRegularDuotone, RectangleVideoOnDemandIconThin as RectangleVideoOnDemandIconThinDuotone } from "../static/duotone/r.js";
import { RectangleVideoOnDemandIconLight as RectangleVideoOnDemandIconLightSharp, RectangleVideoOnDemandIconRegular as RectangleVideoOnDemandIconRegularSharp, RectangleVideoOnDemandIconSolid as RectangleVideoOnDemandIconSolidSharp, RectangleVideoOnDemandIconThin as RectangleVideoOnDemandIconThinSharp } from "../static/sharp/r.js";
import { RectangleVideoOnDemandIconLight as RectangleVideoOnDemandIconLightSharpDuotone, RectangleVideoOnDemandIconRegular as RectangleVideoOnDemandIconRegularSharpDuotone, RectangleVideoOnDemandIconSolid as RectangleVideoOnDemandIconSolidSharpDuotone, RectangleVideoOnDemandIconThin as RectangleVideoOnDemandIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RectangleVideoOnDemandIconLightClassic,
    "regular": RectangleVideoOnDemandIconRegularClassic,
    "solid": RectangleVideoOnDemandIconSolidClassic,
    "thin": RectangleVideoOnDemandIconThinClassic,
  },
  "duotone": {
    "default": RectangleVideoOnDemandIconDefaultDuotone,
    "light": RectangleVideoOnDemandIconLightDuotone,
    "regular": RectangleVideoOnDemandIconRegularDuotone,
    "thin": RectangleVideoOnDemandIconThinDuotone,
  },
  "sharp": {
    "light": RectangleVideoOnDemandIconLightSharp,
    "regular": RectangleVideoOnDemandIconRegularSharp,
    "solid": RectangleVideoOnDemandIconSolidSharp,
    "thin": RectangleVideoOnDemandIconThinSharp,
  },
  "sharp-duotone": {
    "light": RectangleVideoOnDemandIconLightSharpDuotone,
    "regular": RectangleVideoOnDemandIconRegularSharpDuotone,
    "solid": RectangleVideoOnDemandIconSolidSharpDuotone,
    "thin": RectangleVideoOnDemandIconThinSharpDuotone,
  },
};

export const RectangleVideoOnDemandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
