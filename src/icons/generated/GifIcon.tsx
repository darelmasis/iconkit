import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GifIconLight as GifIconLightClassic, GifIconRegular as GifIconRegularClassic, GifIconSolid as GifIconSolidClassic, GifIconThin as GifIconThinClassic } from "../static/classic/g.js";
import { GifIconDefault as GifIconDefaultDuotone, GifIconLight as GifIconLightDuotone, GifIconRegular as GifIconRegularDuotone, GifIconThin as GifIconThinDuotone } from "../static/duotone/g.js";
import { GifIconLight as GifIconLightSharp, GifIconRegular as GifIconRegularSharp, GifIconSolid as GifIconSolidSharp, GifIconThin as GifIconThinSharp } from "../static/sharp/g.js";
import { GifIconLight as GifIconLightSharpDuotone, GifIconRegular as GifIconRegularSharpDuotone, GifIconSolid as GifIconSolidSharpDuotone, GifIconThin as GifIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GifIconLightClassic,
    "regular": GifIconRegularClassic,
    "solid": GifIconSolidClassic,
    "thin": GifIconThinClassic,
  },
  "duotone": {
    "default": GifIconDefaultDuotone,
    "light": GifIconLightDuotone,
    "regular": GifIconRegularDuotone,
    "thin": GifIconThinDuotone,
  },
  "sharp": {
    "light": GifIconLightSharp,
    "regular": GifIconRegularSharp,
    "solid": GifIconSolidSharp,
    "thin": GifIconThinSharp,
  },
  "sharp-duotone": {
    "light": GifIconLightSharpDuotone,
    "regular": GifIconRegularSharpDuotone,
    "solid": GifIconSolidSharpDuotone,
    "thin": GifIconThinSharpDuotone,
  },
};

export const GifIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
