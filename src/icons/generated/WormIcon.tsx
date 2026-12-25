import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WormIconLight as WormIconLightClassic, WormIconRegular as WormIconRegularClassic, WormIconSolid as WormIconSolidClassic, WormIconThin as WormIconThinClassic } from "../static/classic/w.js";
import { WormIconDefault as WormIconDefaultDuotone, WormIconLight as WormIconLightDuotone, WormIconRegular as WormIconRegularDuotone, WormIconThin as WormIconThinDuotone } from "../static/duotone/w.js";
import { WormIconLight as WormIconLightSharp, WormIconRegular as WormIconRegularSharp, WormIconSolid as WormIconSolidSharp, WormIconThin as WormIconThinSharp } from "../static/sharp/w.js";
import { WormIconLight as WormIconLightSharpDuotone, WormIconRegular as WormIconRegularSharpDuotone, WormIconSolid as WormIconSolidSharpDuotone, WormIconThin as WormIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WormIconLightClassic,
    "regular": WormIconRegularClassic,
    "solid": WormIconSolidClassic,
    "thin": WormIconThinClassic,
  },
  "duotone": {
    "default": WormIconDefaultDuotone,
    "light": WormIconLightDuotone,
    "regular": WormIconRegularDuotone,
    "thin": WormIconThinDuotone,
  },
  "sharp": {
    "light": WormIconLightSharp,
    "regular": WormIconRegularSharp,
    "solid": WormIconSolidSharp,
    "thin": WormIconThinSharp,
  },
  "sharp-duotone": {
    "light": WormIconLightSharpDuotone,
    "regular": WormIconRegularSharpDuotone,
    "solid": WormIconSolidSharpDuotone,
    "thin": WormIconThinSharpDuotone,
  },
};

export const WormIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
