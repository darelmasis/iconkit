import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpAZIconLight as ArrowUpAZIconLightClassic, ArrowUpAZIconRegular as ArrowUpAZIconRegularClassic, ArrowUpAZIconSolid as ArrowUpAZIconSolidClassic, ArrowUpAZIconThin as ArrowUpAZIconThinClassic } from "../static/classic/a.js";
import { ArrowUpAZIconDefault as ArrowUpAZIconDefaultDuotone, ArrowUpAZIconLight as ArrowUpAZIconLightDuotone, ArrowUpAZIconRegular as ArrowUpAZIconRegularDuotone, ArrowUpAZIconThin as ArrowUpAZIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpAZIconLight as ArrowUpAZIconLightSharp, ArrowUpAZIconRegular as ArrowUpAZIconRegularSharp, ArrowUpAZIconSolid as ArrowUpAZIconSolidSharp, ArrowUpAZIconThin as ArrowUpAZIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpAZIconLight as ArrowUpAZIconLightSharpDuotone, ArrowUpAZIconRegular as ArrowUpAZIconRegularSharpDuotone, ArrowUpAZIconSolid as ArrowUpAZIconSolidSharpDuotone, ArrowUpAZIconThin as ArrowUpAZIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpAZIconLightClassic,
    "regular": ArrowUpAZIconRegularClassic,
    "solid": ArrowUpAZIconSolidClassic,
    "thin": ArrowUpAZIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpAZIconDefaultDuotone,
    "light": ArrowUpAZIconLightDuotone,
    "regular": ArrowUpAZIconRegularDuotone,
    "thin": ArrowUpAZIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpAZIconLightSharp,
    "regular": ArrowUpAZIconRegularSharp,
    "solid": ArrowUpAZIconSolidSharp,
    "thin": ArrowUpAZIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpAZIconLightSharpDuotone,
    "regular": ArrowUpAZIconRegularSharpDuotone,
    "solid": ArrowUpAZIconSolidSharpDuotone,
    "thin": ArrowUpAZIconThinSharpDuotone,
  },
};

export const ArrowUpAZIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
