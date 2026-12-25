import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { IdCardAltIconLight as IdCardAltIconLightClassic, IdCardAltIconRegular as IdCardAltIconRegularClassic, IdCardAltIconSolid as IdCardAltIconSolidClassic, IdCardAltIconThin as IdCardAltIconThinClassic } from "../static/classic/i.js";
import { IdCardAltIconDefault as IdCardAltIconDefaultDuotone, IdCardAltIconLight as IdCardAltIconLightDuotone, IdCardAltIconRegular as IdCardAltIconRegularDuotone, IdCardAltIconThin as IdCardAltIconThinDuotone } from "../static/duotone/i.js";
import { IdCardAltIconLight as IdCardAltIconLightSharp, IdCardAltIconRegular as IdCardAltIconRegularSharp, IdCardAltIconSolid as IdCardAltIconSolidSharp, IdCardAltIconThin as IdCardAltIconThinSharp } from "../static/sharp/i.js";
import { IdCardAltIconLight as IdCardAltIconLightSharpDuotone, IdCardAltIconRegular as IdCardAltIconRegularSharpDuotone, IdCardAltIconSolid as IdCardAltIconSolidSharpDuotone, IdCardAltIconThin as IdCardAltIconThinSharpDuotone } from "../static/sharp-duotone/i.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": IdCardAltIconLightClassic,
    "regular": IdCardAltIconRegularClassic,
    "solid": IdCardAltIconSolidClassic,
    "thin": IdCardAltIconThinClassic,
  },
  "duotone": {
    "default": IdCardAltIconDefaultDuotone,
    "light": IdCardAltIconLightDuotone,
    "regular": IdCardAltIconRegularDuotone,
    "thin": IdCardAltIconThinDuotone,
  },
  "sharp": {
    "light": IdCardAltIconLightSharp,
    "regular": IdCardAltIconRegularSharp,
    "solid": IdCardAltIconSolidSharp,
    "thin": IdCardAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": IdCardAltIconLightSharpDuotone,
    "regular": IdCardAltIconRegularSharpDuotone,
    "solid": IdCardAltIconSolidSharpDuotone,
    "thin": IdCardAltIconThinSharpDuotone,
  },
};

export const IdCardAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
