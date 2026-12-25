import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WineBottleIconLight as WineBottleIconLightClassic, WineBottleIconRegular as WineBottleIconRegularClassic, WineBottleIconSolid as WineBottleIconSolidClassic, WineBottleIconThin as WineBottleIconThinClassic } from "../static/classic/w.js";
import { WineBottleIconDefault as WineBottleIconDefaultDuotone, WineBottleIconLight as WineBottleIconLightDuotone, WineBottleIconRegular as WineBottleIconRegularDuotone, WineBottleIconThin as WineBottleIconThinDuotone } from "../static/duotone/w.js";
import { WineBottleIconLight as WineBottleIconLightSharp, WineBottleIconRegular as WineBottleIconRegularSharp, WineBottleIconSolid as WineBottleIconSolidSharp, WineBottleIconThin as WineBottleIconThinSharp } from "../static/sharp/w.js";
import { WineBottleIconLight as WineBottleIconLightSharpDuotone, WineBottleIconRegular as WineBottleIconRegularSharpDuotone, WineBottleIconSolid as WineBottleIconSolidSharpDuotone, WineBottleIconThin as WineBottleIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WineBottleIconLightClassic,
    "regular": WineBottleIconRegularClassic,
    "solid": WineBottleIconSolidClassic,
    "thin": WineBottleIconThinClassic,
  },
  "duotone": {
    "default": WineBottleIconDefaultDuotone,
    "light": WineBottleIconLightDuotone,
    "regular": WineBottleIconRegularDuotone,
    "thin": WineBottleIconThinDuotone,
  },
  "sharp": {
    "light": WineBottleIconLightSharp,
    "regular": WineBottleIconRegularSharp,
    "solid": WineBottleIconSolidSharp,
    "thin": WineBottleIconThinSharp,
  },
  "sharp-duotone": {
    "light": WineBottleIconLightSharpDuotone,
    "regular": WineBottleIconRegularSharpDuotone,
    "solid": WineBottleIconSolidSharpDuotone,
    "thin": WineBottleIconThinSharpDuotone,
  },
};

export const WineBottleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
