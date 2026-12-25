import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CompressAltIconLight as CompressAltIconLightClassic, CompressAltIconRegular as CompressAltIconRegularClassic, CompressAltIconSolid as CompressAltIconSolidClassic, CompressAltIconThin as CompressAltIconThinClassic } from "../static/classic/c.js";
import { CompressAltIconDefault as CompressAltIconDefaultDuotone, CompressAltIconLight as CompressAltIconLightDuotone, CompressAltIconRegular as CompressAltIconRegularDuotone, CompressAltIconThin as CompressAltIconThinDuotone } from "../static/duotone/c.js";
import { CompressAltIconLight as CompressAltIconLightSharp, CompressAltIconRegular as CompressAltIconRegularSharp, CompressAltIconSolid as CompressAltIconSolidSharp, CompressAltIconThin as CompressAltIconThinSharp } from "../static/sharp/c.js";
import { CompressAltIconLight as CompressAltIconLightSharpDuotone, CompressAltIconRegular as CompressAltIconRegularSharpDuotone, CompressAltIconSolid as CompressAltIconSolidSharpDuotone, CompressAltIconThin as CompressAltIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CompressAltIconLightClassic,
    "regular": CompressAltIconRegularClassic,
    "solid": CompressAltIconSolidClassic,
    "thin": CompressAltIconThinClassic,
  },
  "duotone": {
    "default": CompressAltIconDefaultDuotone,
    "light": CompressAltIconLightDuotone,
    "regular": CompressAltIconRegularDuotone,
    "thin": CompressAltIconThinDuotone,
  },
  "sharp": {
    "light": CompressAltIconLightSharp,
    "regular": CompressAltIconRegularSharp,
    "solid": CompressAltIconSolidSharp,
    "thin": CompressAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": CompressAltIconLightSharpDuotone,
    "regular": CompressAltIconRegularSharpDuotone,
    "solid": CompressAltIconSolidSharpDuotone,
    "thin": CompressAltIconThinSharpDuotone,
  },
};

export const CompressAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
