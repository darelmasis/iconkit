import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CircleTengeIconLight as CircleTengeIconLightClassic, CircleTengeIconRegular as CircleTengeIconRegularClassic, CircleTengeIconSolid as CircleTengeIconSolidClassic, CircleTengeIconThin as CircleTengeIconThinClassic } from "../static/classic/c.js";
import { CircleTengeIconDefault as CircleTengeIconDefaultDuotone, CircleTengeIconLight as CircleTengeIconLightDuotone, CircleTengeIconRegular as CircleTengeIconRegularDuotone, CircleTengeIconThin as CircleTengeIconThinDuotone } from "../static/duotone/c.js";
import { CircleTengeIconLight as CircleTengeIconLightSharp, CircleTengeIconRegular as CircleTengeIconRegularSharp, CircleTengeIconSolid as CircleTengeIconSolidSharp, CircleTengeIconThin as CircleTengeIconThinSharp } from "../static/sharp/c.js";
import { CircleTengeIconLight as CircleTengeIconLightSharpDuotone, CircleTengeIconRegular as CircleTengeIconRegularSharpDuotone, CircleTengeIconSolid as CircleTengeIconSolidSharpDuotone, CircleTengeIconThin as CircleTengeIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CircleTengeIconLightClassic,
    "regular": CircleTengeIconRegularClassic,
    "solid": CircleTengeIconSolidClassic,
    "thin": CircleTengeIconThinClassic,
  },
  "duotone": {
    "default": CircleTengeIconDefaultDuotone,
    "light": CircleTengeIconLightDuotone,
    "regular": CircleTengeIconRegularDuotone,
    "thin": CircleTengeIconThinDuotone,
  },
  "sharp": {
    "light": CircleTengeIconLightSharp,
    "regular": CircleTengeIconRegularSharp,
    "solid": CircleTengeIconSolidSharp,
    "thin": CircleTengeIconThinSharp,
  },
  "sharp-duotone": {
    "light": CircleTengeIconLightSharpDuotone,
    "regular": CircleTengeIconRegularSharpDuotone,
    "solid": CircleTengeIconSolidSharpDuotone,
    "thin": CircleTengeIconThinSharpDuotone,
  },
};

export const CircleTengeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
