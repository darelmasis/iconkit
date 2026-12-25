import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BusinessFrontIconLight as BusinessFrontIconLightClassic, BusinessFrontIconRegular as BusinessFrontIconRegularClassic, BusinessFrontIconSolid as BusinessFrontIconSolidClassic, BusinessFrontIconThin as BusinessFrontIconThinClassic } from "../static/classic/b.js";
import { BusinessFrontIconDefault as BusinessFrontIconDefaultDuotone, BusinessFrontIconLight as BusinessFrontIconLightDuotone, BusinessFrontIconRegular as BusinessFrontIconRegularDuotone, BusinessFrontIconThin as BusinessFrontIconThinDuotone } from "../static/duotone/b.js";
import { BusinessFrontIconLight as BusinessFrontIconLightSharp, BusinessFrontIconRegular as BusinessFrontIconRegularSharp, BusinessFrontIconSolid as BusinessFrontIconSolidSharp, BusinessFrontIconThin as BusinessFrontIconThinSharp } from "../static/sharp/b.js";
import { BusinessFrontIconLight as BusinessFrontIconLightSharpDuotone, BusinessFrontIconRegular as BusinessFrontIconRegularSharpDuotone, BusinessFrontIconSolid as BusinessFrontIconSolidSharpDuotone, BusinessFrontIconThin as BusinessFrontIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BusinessFrontIconLightClassic,
    "regular": BusinessFrontIconRegularClassic,
    "solid": BusinessFrontIconSolidClassic,
    "thin": BusinessFrontIconThinClassic,
  },
  "duotone": {
    "default": BusinessFrontIconDefaultDuotone,
    "light": BusinessFrontIconLightDuotone,
    "regular": BusinessFrontIconRegularDuotone,
    "thin": BusinessFrontIconThinDuotone,
  },
  "sharp": {
    "light": BusinessFrontIconLightSharp,
    "regular": BusinessFrontIconRegularSharp,
    "solid": BusinessFrontIconSolidSharp,
    "thin": BusinessFrontIconThinSharp,
  },
  "sharp-duotone": {
    "light": BusinessFrontIconLightSharpDuotone,
    "regular": BusinessFrontIconRegularSharpDuotone,
    "solid": BusinessFrontIconSolidSharpDuotone,
    "thin": BusinessFrontIconThinSharpDuotone,
  },
};

export const BusinessFrontIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
