import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudFogIconLight as CloudFogIconLightClassic, CloudFogIconRegular as CloudFogIconRegularClassic, CloudFogIconSolid as CloudFogIconSolidClassic, CloudFogIconThin as CloudFogIconThinClassic } from "../static/classic/c.js";
import { CloudFogIconDefault as CloudFogIconDefaultDuotone, CloudFogIconLight as CloudFogIconLightDuotone, CloudFogIconRegular as CloudFogIconRegularDuotone, CloudFogIconThin as CloudFogIconThinDuotone } from "../static/duotone/c.js";
import { CloudFogIconLight as CloudFogIconLightSharp, CloudFogIconRegular as CloudFogIconRegularSharp, CloudFogIconSolid as CloudFogIconSolidSharp, CloudFogIconThin as CloudFogIconThinSharp } from "../static/sharp/c.js";
import { CloudFogIconLight as CloudFogIconLightSharpDuotone, CloudFogIconRegular as CloudFogIconRegularSharpDuotone, CloudFogIconSolid as CloudFogIconSolidSharpDuotone, CloudFogIconThin as CloudFogIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudFogIconLightClassic,
    "regular": CloudFogIconRegularClassic,
    "solid": CloudFogIconSolidClassic,
    "thin": CloudFogIconThinClassic,
  },
  "duotone": {
    "default": CloudFogIconDefaultDuotone,
    "light": CloudFogIconLightDuotone,
    "regular": CloudFogIconRegularDuotone,
    "thin": CloudFogIconThinDuotone,
  },
  "sharp": {
    "light": CloudFogIconLightSharp,
    "regular": CloudFogIconRegularSharp,
    "solid": CloudFogIconSolidSharp,
    "thin": CloudFogIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudFogIconLightSharpDuotone,
    "regular": CloudFogIconRegularSharpDuotone,
    "solid": CloudFogIconSolidSharpDuotone,
    "thin": CloudFogIconThinSharpDuotone,
  },
};

export const CloudFogIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
