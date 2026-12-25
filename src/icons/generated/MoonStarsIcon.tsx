import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoonStarsIconLight as MoonStarsIconLightClassic, MoonStarsIconRegular as MoonStarsIconRegularClassic, MoonStarsIconSolid as MoonStarsIconSolidClassic, MoonStarsIconThin as MoonStarsIconThinClassic } from "../static/classic/m.js";
import { MoonStarsIconDefault as MoonStarsIconDefaultDuotone, MoonStarsIconLight as MoonStarsIconLightDuotone, MoonStarsIconRegular as MoonStarsIconRegularDuotone, MoonStarsIconThin as MoonStarsIconThinDuotone } from "../static/duotone/m.js";
import { MoonStarsIconLight as MoonStarsIconLightSharp, MoonStarsIconRegular as MoonStarsIconRegularSharp, MoonStarsIconSolid as MoonStarsIconSolidSharp, MoonStarsIconThin as MoonStarsIconThinSharp } from "../static/sharp/m.js";
import { MoonStarsIconLight as MoonStarsIconLightSharpDuotone, MoonStarsIconRegular as MoonStarsIconRegularSharpDuotone, MoonStarsIconSolid as MoonStarsIconSolidSharpDuotone, MoonStarsIconThin as MoonStarsIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoonStarsIconLightClassic,
    "regular": MoonStarsIconRegularClassic,
    "solid": MoonStarsIconSolidClassic,
    "thin": MoonStarsIconThinClassic,
  },
  "duotone": {
    "default": MoonStarsIconDefaultDuotone,
    "light": MoonStarsIconLightDuotone,
    "regular": MoonStarsIconRegularDuotone,
    "thin": MoonStarsIconThinDuotone,
  },
  "sharp": {
    "light": MoonStarsIconLightSharp,
    "regular": MoonStarsIconRegularSharp,
    "solid": MoonStarsIconSolidSharp,
    "thin": MoonStarsIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoonStarsIconLightSharpDuotone,
    "regular": MoonStarsIconRegularSharpDuotone,
    "solid": MoonStarsIconSolidSharpDuotone,
    "thin": MoonStarsIconThinSharpDuotone,
  },
};

export const MoonStarsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
