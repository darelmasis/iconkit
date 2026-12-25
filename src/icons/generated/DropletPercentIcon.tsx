import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DropletPercentIconLight as DropletPercentIconLightClassic, DropletPercentIconRegular as DropletPercentIconRegularClassic, DropletPercentIconSolid as DropletPercentIconSolidClassic, DropletPercentIconThin as DropletPercentIconThinClassic } from "../static/classic/d.js";
import { DropletPercentIconDefault as DropletPercentIconDefaultDuotone, DropletPercentIconLight as DropletPercentIconLightDuotone, DropletPercentIconRegular as DropletPercentIconRegularDuotone, DropletPercentIconThin as DropletPercentIconThinDuotone } from "../static/duotone/d.js";
import { DropletPercentIconLight as DropletPercentIconLightSharp, DropletPercentIconRegular as DropletPercentIconRegularSharp, DropletPercentIconSolid as DropletPercentIconSolidSharp, DropletPercentIconThin as DropletPercentIconThinSharp } from "../static/sharp/d.js";
import { DropletPercentIconLight as DropletPercentIconLightSharpDuotone, DropletPercentIconRegular as DropletPercentIconRegularSharpDuotone, DropletPercentIconSolid as DropletPercentIconSolidSharpDuotone, DropletPercentIconThin as DropletPercentIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DropletPercentIconLightClassic,
    "regular": DropletPercentIconRegularClassic,
    "solid": DropletPercentIconSolidClassic,
    "thin": DropletPercentIconThinClassic,
  },
  "duotone": {
    "default": DropletPercentIconDefaultDuotone,
    "light": DropletPercentIconLightDuotone,
    "regular": DropletPercentIconRegularDuotone,
    "thin": DropletPercentIconThinDuotone,
  },
  "sharp": {
    "light": DropletPercentIconLightSharp,
    "regular": DropletPercentIconRegularSharp,
    "solid": DropletPercentIconSolidSharp,
    "thin": DropletPercentIconThinSharp,
  },
  "sharp-duotone": {
    "light": DropletPercentIconLightSharpDuotone,
    "regular": DropletPercentIconRegularSharpDuotone,
    "solid": DropletPercentIconSolidSharpDuotone,
    "thin": DropletPercentIconThinSharpDuotone,
  },
};

export const DropletPercentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
