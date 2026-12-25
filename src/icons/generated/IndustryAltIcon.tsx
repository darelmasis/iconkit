import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IndustryAltIconLight as IndustryAltIconLightClassic, IndustryAltIconRegular as IndustryAltIconRegularClassic, IndustryAltIconSolid as IndustryAltIconSolidClassic, IndustryAltIconThin as IndustryAltIconThinClassic } from "../static/classic/i.js";
import { IndustryAltIconDefault as IndustryAltIconDefaultDuotone, IndustryAltIconLight as IndustryAltIconLightDuotone, IndustryAltIconRegular as IndustryAltIconRegularDuotone, IndustryAltIconThin as IndustryAltIconThinDuotone } from "../static/duotone/i.js";
import { IndustryAltIconLight as IndustryAltIconLightSharp, IndustryAltIconRegular as IndustryAltIconRegularSharp, IndustryAltIconSolid as IndustryAltIconSolidSharp, IndustryAltIconThin as IndustryAltIconThinSharp } from "../static/sharp/i.js";
import { IndustryAltIconLight as IndustryAltIconLightSharpDuotone, IndustryAltIconRegular as IndustryAltIconRegularSharpDuotone, IndustryAltIconSolid as IndustryAltIconSolidSharpDuotone, IndustryAltIconThin as IndustryAltIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IndustryAltIconLightClassic,
    "regular": IndustryAltIconRegularClassic,
    "solid": IndustryAltIconSolidClassic,
    "thin": IndustryAltIconThinClassic,
  },
  "duotone": {
    "default": IndustryAltIconDefaultDuotone,
    "light": IndustryAltIconLightDuotone,
    "regular": IndustryAltIconRegularDuotone,
    "thin": IndustryAltIconThinDuotone,
  },
  "sharp": {
    "light": IndustryAltIconLightSharp,
    "regular": IndustryAltIconRegularSharp,
    "solid": IndustryAltIconSolidSharp,
    "thin": IndustryAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": IndustryAltIconLightSharpDuotone,
    "regular": IndustryAltIconRegularSharpDuotone,
    "solid": IndustryAltIconSolidSharpDuotone,
    "thin": IndustryAltIconThinSharpDuotone,
  },
};

export const IndustryAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
