import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudCheckIconLight as CloudCheckIconLightClassic, CloudCheckIconRegular as CloudCheckIconRegularClassic, CloudCheckIconSolid as CloudCheckIconSolidClassic, CloudCheckIconThin as CloudCheckIconThinClassic } from "../static/classic/c.js";
import { CloudCheckIconDefault as CloudCheckIconDefaultDuotone, CloudCheckIconLight as CloudCheckIconLightDuotone, CloudCheckIconRegular as CloudCheckIconRegularDuotone, CloudCheckIconThin as CloudCheckIconThinDuotone } from "../static/duotone/c.js";
import { CloudCheckIconLight as CloudCheckIconLightSharp, CloudCheckIconRegular as CloudCheckIconRegularSharp, CloudCheckIconSolid as CloudCheckIconSolidSharp, CloudCheckIconThin as CloudCheckIconThinSharp } from "../static/sharp/c.js";
import { CloudCheckIconLight as CloudCheckIconLightSharpDuotone, CloudCheckIconRegular as CloudCheckIconRegularSharpDuotone, CloudCheckIconSolid as CloudCheckIconSolidSharpDuotone, CloudCheckIconThin as CloudCheckIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudCheckIconLightClassic,
    "regular": CloudCheckIconRegularClassic,
    "solid": CloudCheckIconSolidClassic,
    "thin": CloudCheckIconThinClassic,
  },
  "duotone": {
    "default": CloudCheckIconDefaultDuotone,
    "light": CloudCheckIconLightDuotone,
    "regular": CloudCheckIconRegularDuotone,
    "thin": CloudCheckIconThinDuotone,
  },
  "sharp": {
    "light": CloudCheckIconLightSharp,
    "regular": CloudCheckIconRegularSharp,
    "solid": CloudCheckIconSolidSharp,
    "thin": CloudCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudCheckIconLightSharpDuotone,
    "regular": CloudCheckIconRegularSharpDuotone,
    "solid": CloudCheckIconSolidSharpDuotone,
    "thin": CloudCheckIconThinSharpDuotone,
  },
};

export const CloudCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
