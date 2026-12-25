import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GiftsIconLight as GiftsIconLightClassic, GiftsIconRegular as GiftsIconRegularClassic, GiftsIconSolid as GiftsIconSolidClassic, GiftsIconThin as GiftsIconThinClassic } from "../static/classic/g.js";
import { GiftsIconDefault as GiftsIconDefaultDuotone, GiftsIconLight as GiftsIconLightDuotone, GiftsIconRegular as GiftsIconRegularDuotone, GiftsIconThin as GiftsIconThinDuotone } from "../static/duotone/g.js";
import { GiftsIconLight as GiftsIconLightSharp, GiftsIconRegular as GiftsIconRegularSharp, GiftsIconSolid as GiftsIconSolidSharp, GiftsIconThin as GiftsIconThinSharp } from "../static/sharp/g.js";
import { GiftsIconLight as GiftsIconLightSharpDuotone, GiftsIconRegular as GiftsIconRegularSharpDuotone, GiftsIconSolid as GiftsIconSolidSharpDuotone, GiftsIconThin as GiftsIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GiftsIconLightClassic,
    "regular": GiftsIconRegularClassic,
    "solid": GiftsIconSolidClassic,
    "thin": GiftsIconThinClassic,
  },
  "duotone": {
    "default": GiftsIconDefaultDuotone,
    "light": GiftsIconLightDuotone,
    "regular": GiftsIconRegularDuotone,
    "thin": GiftsIconThinDuotone,
  },
  "sharp": {
    "light": GiftsIconLightSharp,
    "regular": GiftsIconRegularSharp,
    "solid": GiftsIconSolidSharp,
    "thin": GiftsIconThinSharp,
  },
  "sharp-duotone": {
    "light": GiftsIconLightSharpDuotone,
    "regular": GiftsIconRegularSharpDuotone,
    "solid": GiftsIconSolidSharpDuotone,
    "thin": GiftsIconThinSharpDuotone,
  },
};

export const GiftsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
