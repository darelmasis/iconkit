import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BinocularsIconLight as BinocularsIconLightClassic, BinocularsIconRegular as BinocularsIconRegularClassic, BinocularsIconSolid as BinocularsIconSolidClassic, BinocularsIconThin as BinocularsIconThinClassic } from "../static/classic/b.js";
import { BinocularsIconDefault as BinocularsIconDefaultDuotone, BinocularsIconLight as BinocularsIconLightDuotone, BinocularsIconRegular as BinocularsIconRegularDuotone, BinocularsIconThin as BinocularsIconThinDuotone } from "../static/duotone/b.js";
import { BinocularsIconLight as BinocularsIconLightSharp, BinocularsIconRegular as BinocularsIconRegularSharp, BinocularsIconSolid as BinocularsIconSolidSharp, BinocularsIconThin as BinocularsIconThinSharp } from "../static/sharp/b.js";
import { BinocularsIconLight as BinocularsIconLightSharpDuotone, BinocularsIconRegular as BinocularsIconRegularSharpDuotone, BinocularsIconSolid as BinocularsIconSolidSharpDuotone, BinocularsIconThin as BinocularsIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BinocularsIconLightClassic,
    "regular": BinocularsIconRegularClassic,
    "solid": BinocularsIconSolidClassic,
    "thin": BinocularsIconThinClassic,
  },
  "duotone": {
    "default": BinocularsIconDefaultDuotone,
    "light": BinocularsIconLightDuotone,
    "regular": BinocularsIconRegularDuotone,
    "thin": BinocularsIconThinDuotone,
  },
  "sharp": {
    "light": BinocularsIconLightSharp,
    "regular": BinocularsIconRegularSharp,
    "solid": BinocularsIconSolidSharp,
    "thin": BinocularsIconThinSharp,
  },
  "sharp-duotone": {
    "light": BinocularsIconLightSharpDuotone,
    "regular": BinocularsIconRegularSharpDuotone,
    "solid": BinocularsIconSolidSharpDuotone,
    "thin": BinocularsIconThinSharpDuotone,
  },
};

export const BinocularsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
