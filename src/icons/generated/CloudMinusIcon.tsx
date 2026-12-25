import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudMinusIconLight as CloudMinusIconLightClassic, CloudMinusIconRegular as CloudMinusIconRegularClassic, CloudMinusIconSolid as CloudMinusIconSolidClassic, CloudMinusIconThin as CloudMinusIconThinClassic } from "../static/classic/c.js";
import { CloudMinusIconDefault as CloudMinusIconDefaultDuotone, CloudMinusIconLight as CloudMinusIconLightDuotone, CloudMinusIconRegular as CloudMinusIconRegularDuotone, CloudMinusIconThin as CloudMinusIconThinDuotone } from "../static/duotone/c.js";
import { CloudMinusIconLight as CloudMinusIconLightSharp, CloudMinusIconRegular as CloudMinusIconRegularSharp, CloudMinusIconSolid as CloudMinusIconSolidSharp, CloudMinusIconThin as CloudMinusIconThinSharp } from "../static/sharp/c.js";
import { CloudMinusIconLight as CloudMinusIconLightSharpDuotone, CloudMinusIconRegular as CloudMinusIconRegularSharpDuotone, CloudMinusIconSolid as CloudMinusIconSolidSharpDuotone, CloudMinusIconThin as CloudMinusIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudMinusIconLightClassic,
    "regular": CloudMinusIconRegularClassic,
    "solid": CloudMinusIconSolidClassic,
    "thin": CloudMinusIconThinClassic,
  },
  "duotone": {
    "default": CloudMinusIconDefaultDuotone,
    "light": CloudMinusIconLightDuotone,
    "regular": CloudMinusIconRegularDuotone,
    "thin": CloudMinusIconThinDuotone,
  },
  "sharp": {
    "light": CloudMinusIconLightSharp,
    "regular": CloudMinusIconRegularSharp,
    "solid": CloudMinusIconSolidSharp,
    "thin": CloudMinusIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudMinusIconLightSharpDuotone,
    "regular": CloudMinusIconRegularSharpDuotone,
    "solid": CloudMinusIconSolidSharpDuotone,
    "thin": CloudMinusIconThinSharpDuotone,
  },
};

export const CloudMinusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
