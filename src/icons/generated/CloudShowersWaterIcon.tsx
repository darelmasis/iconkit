import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudShowersWaterIconLight as CloudShowersWaterIconLightClassic, CloudShowersWaterIconRegular as CloudShowersWaterIconRegularClassic, CloudShowersWaterIconSolid as CloudShowersWaterIconSolidClassic, CloudShowersWaterIconThin as CloudShowersWaterIconThinClassic } from "../static/classic/c.js";
import { CloudShowersWaterIconDefault as CloudShowersWaterIconDefaultDuotone, CloudShowersWaterIconLight as CloudShowersWaterIconLightDuotone, CloudShowersWaterIconRegular as CloudShowersWaterIconRegularDuotone, CloudShowersWaterIconThin as CloudShowersWaterIconThinDuotone } from "../static/duotone/c.js";
import { CloudShowersWaterIconLight as CloudShowersWaterIconLightSharp, CloudShowersWaterIconRegular as CloudShowersWaterIconRegularSharp, CloudShowersWaterIconSolid as CloudShowersWaterIconSolidSharp, CloudShowersWaterIconThin as CloudShowersWaterIconThinSharp } from "../static/sharp/c.js";
import { CloudShowersWaterIconLight as CloudShowersWaterIconLightSharpDuotone, CloudShowersWaterIconRegular as CloudShowersWaterIconRegularSharpDuotone, CloudShowersWaterIconSolid as CloudShowersWaterIconSolidSharpDuotone, CloudShowersWaterIconThin as CloudShowersWaterIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudShowersWaterIconLightClassic,
    "regular": CloudShowersWaterIconRegularClassic,
    "solid": CloudShowersWaterIconSolidClassic,
    "thin": CloudShowersWaterIconThinClassic,
  },
  "duotone": {
    "default": CloudShowersWaterIconDefaultDuotone,
    "light": CloudShowersWaterIconLightDuotone,
    "regular": CloudShowersWaterIconRegularDuotone,
    "thin": CloudShowersWaterIconThinDuotone,
  },
  "sharp": {
    "light": CloudShowersWaterIconLightSharp,
    "regular": CloudShowersWaterIconRegularSharp,
    "solid": CloudShowersWaterIconSolidSharp,
    "thin": CloudShowersWaterIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudShowersWaterIconLightSharpDuotone,
    "regular": CloudShowersWaterIconRegularSharpDuotone,
    "solid": CloudShowersWaterIconSolidSharpDuotone,
    "thin": CloudShowersWaterIconThinSharpDuotone,
  },
};

export const CloudShowersWaterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
