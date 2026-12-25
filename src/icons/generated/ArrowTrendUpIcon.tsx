import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowTrendUpIconLight as ArrowTrendUpIconLightClassic, ArrowTrendUpIconRegular as ArrowTrendUpIconRegularClassic, ArrowTrendUpIconSolid as ArrowTrendUpIconSolidClassic, ArrowTrendUpIconThin as ArrowTrendUpIconThinClassic } from "../static/classic/a.js";
import { ArrowTrendUpIconDefault as ArrowTrendUpIconDefaultDuotone, ArrowTrendUpIconLight as ArrowTrendUpIconLightDuotone, ArrowTrendUpIconRegular as ArrowTrendUpIconRegularDuotone, ArrowTrendUpIconThin as ArrowTrendUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowTrendUpIconLight as ArrowTrendUpIconLightSharp, ArrowTrendUpIconRegular as ArrowTrendUpIconRegularSharp, ArrowTrendUpIconSolid as ArrowTrendUpIconSolidSharp, ArrowTrendUpIconThin as ArrowTrendUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowTrendUpIconLight as ArrowTrendUpIconLightSharpDuotone, ArrowTrendUpIconRegular as ArrowTrendUpIconRegularSharpDuotone, ArrowTrendUpIconSolid as ArrowTrendUpIconSolidSharpDuotone, ArrowTrendUpIconThin as ArrowTrendUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowTrendUpIconLightClassic,
    "regular": ArrowTrendUpIconRegularClassic,
    "solid": ArrowTrendUpIconSolidClassic,
    "thin": ArrowTrendUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowTrendUpIconDefaultDuotone,
    "light": ArrowTrendUpIconLightDuotone,
    "regular": ArrowTrendUpIconRegularDuotone,
    "thin": ArrowTrendUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowTrendUpIconLightSharp,
    "regular": ArrowTrendUpIconRegularSharp,
    "solid": ArrowTrendUpIconSolidSharp,
    "thin": ArrowTrendUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowTrendUpIconLightSharpDuotone,
    "regular": ArrowTrendUpIconRegularSharpDuotone,
    "solid": ArrowTrendUpIconSolidSharpDuotone,
    "thin": ArrowTrendUpIconThinSharpDuotone,
  },
};

export const ArrowTrendUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
