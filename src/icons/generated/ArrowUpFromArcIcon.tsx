import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpFromArcIconLight as ArrowUpFromArcIconLightClassic, ArrowUpFromArcIconRegular as ArrowUpFromArcIconRegularClassic, ArrowUpFromArcIconSolid as ArrowUpFromArcIconSolidClassic, ArrowUpFromArcIconThin as ArrowUpFromArcIconThinClassic } from "../static/classic/a.js";
import { ArrowUpFromArcIconDefault as ArrowUpFromArcIconDefaultDuotone, ArrowUpFromArcIconLight as ArrowUpFromArcIconLightDuotone, ArrowUpFromArcIconRegular as ArrowUpFromArcIconRegularDuotone, ArrowUpFromArcIconThin as ArrowUpFromArcIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpFromArcIconLight as ArrowUpFromArcIconLightSharp, ArrowUpFromArcIconRegular as ArrowUpFromArcIconRegularSharp, ArrowUpFromArcIconSolid as ArrowUpFromArcIconSolidSharp, ArrowUpFromArcIconThin as ArrowUpFromArcIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpFromArcIconLight as ArrowUpFromArcIconLightSharpDuotone, ArrowUpFromArcIconRegular as ArrowUpFromArcIconRegularSharpDuotone, ArrowUpFromArcIconSolid as ArrowUpFromArcIconSolidSharpDuotone, ArrowUpFromArcIconThin as ArrowUpFromArcIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpFromArcIconLightClassic,
    "regular": ArrowUpFromArcIconRegularClassic,
    "solid": ArrowUpFromArcIconSolidClassic,
    "thin": ArrowUpFromArcIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpFromArcIconDefaultDuotone,
    "light": ArrowUpFromArcIconLightDuotone,
    "regular": ArrowUpFromArcIconRegularDuotone,
    "thin": ArrowUpFromArcIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpFromArcIconLightSharp,
    "regular": ArrowUpFromArcIconRegularSharp,
    "solid": ArrowUpFromArcIconSolidSharp,
    "thin": ArrowUpFromArcIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpFromArcIconLightSharpDuotone,
    "regular": ArrowUpFromArcIconRegularSharpDuotone,
    "solid": ArrowUpFromArcIconSolidSharpDuotone,
    "thin": ArrowUpFromArcIconThinSharpDuotone,
  },
};

export const ArrowUpFromArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
