import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BottleDropletIconLight as BottleDropletIconLightClassic, BottleDropletIconRegular as BottleDropletIconRegularClassic, BottleDropletIconSolid as BottleDropletIconSolidClassic, BottleDropletIconThin as BottleDropletIconThinClassic } from "../static/classic/b.js";
import { BottleDropletIconDefault as BottleDropletIconDefaultDuotone, BottleDropletIconLight as BottleDropletIconLightDuotone, BottleDropletIconRegular as BottleDropletIconRegularDuotone, BottleDropletIconThin as BottleDropletIconThinDuotone } from "../static/duotone/b.js";
import { BottleDropletIconLight as BottleDropletIconLightSharp, BottleDropletIconRegular as BottleDropletIconRegularSharp, BottleDropletIconSolid as BottleDropletIconSolidSharp, BottleDropletIconThin as BottleDropletIconThinSharp } from "../static/sharp/b.js";
import { BottleDropletIconLight as BottleDropletIconLightSharpDuotone, BottleDropletIconRegular as BottleDropletIconRegularSharpDuotone, BottleDropletIconSolid as BottleDropletIconSolidSharpDuotone, BottleDropletIconThin as BottleDropletIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BottleDropletIconLightClassic,
    "regular": BottleDropletIconRegularClassic,
    "solid": BottleDropletIconSolidClassic,
    "thin": BottleDropletIconThinClassic,
  },
  "duotone": {
    "default": BottleDropletIconDefaultDuotone,
    "light": BottleDropletIconLightDuotone,
    "regular": BottleDropletIconRegularDuotone,
    "thin": BottleDropletIconThinDuotone,
  },
  "sharp": {
    "light": BottleDropletIconLightSharp,
    "regular": BottleDropletIconRegularSharp,
    "solid": BottleDropletIconSolidSharp,
    "thin": BottleDropletIconThinSharp,
  },
  "sharp-duotone": {
    "light": BottleDropletIconLightSharpDuotone,
    "regular": BottleDropletIconRegularSharpDuotone,
    "solid": BottleDropletIconSolidSharpDuotone,
    "thin": BottleDropletIconThinSharpDuotone,
  },
};

export const BottleDropletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
