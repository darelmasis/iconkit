import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudSunRainIconLight as CloudSunRainIconLightClassic, CloudSunRainIconRegular as CloudSunRainIconRegularClassic, CloudSunRainIconSolid as CloudSunRainIconSolidClassic, CloudSunRainIconThin as CloudSunRainIconThinClassic } from "../static/classic/c.js";
import { CloudSunRainIconDefault as CloudSunRainIconDefaultDuotone, CloudSunRainIconLight as CloudSunRainIconLightDuotone, CloudSunRainIconRegular as CloudSunRainIconRegularDuotone, CloudSunRainIconThin as CloudSunRainIconThinDuotone } from "../static/duotone/c.js";
import { CloudSunRainIconLight as CloudSunRainIconLightSharp, CloudSunRainIconRegular as CloudSunRainIconRegularSharp, CloudSunRainIconSolid as CloudSunRainIconSolidSharp, CloudSunRainIconThin as CloudSunRainIconThinSharp } from "../static/sharp/c.js";
import { CloudSunRainIconLight as CloudSunRainIconLightSharpDuotone, CloudSunRainIconRegular as CloudSunRainIconRegularSharpDuotone, CloudSunRainIconSolid as CloudSunRainIconSolidSharpDuotone, CloudSunRainIconThin as CloudSunRainIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudSunRainIconLightClassic,
    "regular": CloudSunRainIconRegularClassic,
    "solid": CloudSunRainIconSolidClassic,
    "thin": CloudSunRainIconThinClassic,
  },
  "duotone": {
    "default": CloudSunRainIconDefaultDuotone,
    "light": CloudSunRainIconLightDuotone,
    "regular": CloudSunRainIconRegularDuotone,
    "thin": CloudSunRainIconThinDuotone,
  },
  "sharp": {
    "light": CloudSunRainIconLightSharp,
    "regular": CloudSunRainIconRegularSharp,
    "solid": CloudSunRainIconSolidSharp,
    "thin": CloudSunRainIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudSunRainIconLightSharpDuotone,
    "regular": CloudSunRainIconRegularSharpDuotone,
    "solid": CloudSunRainIconSolidSharpDuotone,
    "thin": CloudSunRainIconThinSharpDuotone,
  },
};

export const CloudSunRainIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
