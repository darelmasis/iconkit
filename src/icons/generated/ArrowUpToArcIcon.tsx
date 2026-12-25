import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpToArcIconLight as ArrowUpToArcIconLightClassic, ArrowUpToArcIconRegular as ArrowUpToArcIconRegularClassic, ArrowUpToArcIconSolid as ArrowUpToArcIconSolidClassic, ArrowUpToArcIconThin as ArrowUpToArcIconThinClassic } from "../static/classic/a.js";
import { ArrowUpToArcIconDefault as ArrowUpToArcIconDefaultDuotone, ArrowUpToArcIconLight as ArrowUpToArcIconLightDuotone, ArrowUpToArcIconRegular as ArrowUpToArcIconRegularDuotone, ArrowUpToArcIconThin as ArrowUpToArcIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpToArcIconLight as ArrowUpToArcIconLightSharp, ArrowUpToArcIconRegular as ArrowUpToArcIconRegularSharp, ArrowUpToArcIconSolid as ArrowUpToArcIconSolidSharp, ArrowUpToArcIconThin as ArrowUpToArcIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpToArcIconLight as ArrowUpToArcIconLightSharpDuotone, ArrowUpToArcIconRegular as ArrowUpToArcIconRegularSharpDuotone, ArrowUpToArcIconSolid as ArrowUpToArcIconSolidSharpDuotone, ArrowUpToArcIconThin as ArrowUpToArcIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpToArcIconLightClassic,
    "regular": ArrowUpToArcIconRegularClassic,
    "solid": ArrowUpToArcIconSolidClassic,
    "thin": ArrowUpToArcIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpToArcIconDefaultDuotone,
    "light": ArrowUpToArcIconLightDuotone,
    "regular": ArrowUpToArcIconRegularDuotone,
    "thin": ArrowUpToArcIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpToArcIconLightSharp,
    "regular": ArrowUpToArcIconRegularSharp,
    "solid": ArrowUpToArcIconSolidSharp,
    "thin": ArrowUpToArcIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpToArcIconLightSharpDuotone,
    "regular": ArrowUpToArcIconRegularSharpDuotone,
    "solid": ArrowUpToArcIconSolidSharpDuotone,
    "thin": ArrowUpToArcIconThinSharpDuotone,
  },
};

export const ArrowUpToArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
