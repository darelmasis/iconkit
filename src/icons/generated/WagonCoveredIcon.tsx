import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { WagonCoveredIconLight as WagonCoveredIconLightClassic, WagonCoveredIconRegular as WagonCoveredIconRegularClassic, WagonCoveredIconSolid as WagonCoveredIconSolidClassic, WagonCoveredIconThin as WagonCoveredIconThinClassic } from "../static/classic/w.js";
import { WagonCoveredIconDefault as WagonCoveredIconDefaultDuotone, WagonCoveredIconLight as WagonCoveredIconLightDuotone, WagonCoveredIconRegular as WagonCoveredIconRegularDuotone, WagonCoveredIconThin as WagonCoveredIconThinDuotone } from "../static/duotone/w.js";
import { WagonCoveredIconLight as WagonCoveredIconLightSharp, WagonCoveredIconRegular as WagonCoveredIconRegularSharp, WagonCoveredIconSolid as WagonCoveredIconSolidSharp, WagonCoveredIconThin as WagonCoveredIconThinSharp } from "../static/sharp/w.js";
import { WagonCoveredIconLight as WagonCoveredIconLightSharpDuotone, WagonCoveredIconRegular as WagonCoveredIconRegularSharpDuotone, WagonCoveredIconSolid as WagonCoveredIconSolidSharpDuotone, WagonCoveredIconThin as WagonCoveredIconThinSharpDuotone } from "../static/sharp-duotone/w.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": WagonCoveredIconLightClassic,
    "regular": WagonCoveredIconRegularClassic,
    "solid": WagonCoveredIconSolidClassic,
    "thin": WagonCoveredIconThinClassic,
  },
  "duotone": {
    "default": WagonCoveredIconDefaultDuotone,
    "light": WagonCoveredIconLightDuotone,
    "regular": WagonCoveredIconRegularDuotone,
    "thin": WagonCoveredIconThinDuotone,
  },
  "sharp": {
    "light": WagonCoveredIconLightSharp,
    "regular": WagonCoveredIconRegularSharp,
    "solid": WagonCoveredIconSolidSharp,
    "thin": WagonCoveredIconThinSharp,
  },
  "sharp-duotone": {
    "light": WagonCoveredIconLightSharpDuotone,
    "regular": WagonCoveredIconRegularSharpDuotone,
    "solid": WagonCoveredIconSolidSharpDuotone,
    "thin": WagonCoveredIconThinSharpDuotone,
  },
};

export const WagonCoveredIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
