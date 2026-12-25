import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownFromArcIconLight as ArrowDownFromArcIconLightClassic, ArrowDownFromArcIconRegular as ArrowDownFromArcIconRegularClassic, ArrowDownFromArcIconSolid as ArrowDownFromArcIconSolidClassic, ArrowDownFromArcIconThin as ArrowDownFromArcIconThinClassic } from "../static/classic/a.js";
import { ArrowDownFromArcIconDefault as ArrowDownFromArcIconDefaultDuotone, ArrowDownFromArcIconLight as ArrowDownFromArcIconLightDuotone, ArrowDownFromArcIconRegular as ArrowDownFromArcIconRegularDuotone, ArrowDownFromArcIconThin as ArrowDownFromArcIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownFromArcIconLight as ArrowDownFromArcIconLightSharp, ArrowDownFromArcIconRegular as ArrowDownFromArcIconRegularSharp, ArrowDownFromArcIconSolid as ArrowDownFromArcIconSolidSharp, ArrowDownFromArcIconThin as ArrowDownFromArcIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownFromArcIconLight as ArrowDownFromArcIconLightSharpDuotone, ArrowDownFromArcIconRegular as ArrowDownFromArcIconRegularSharpDuotone, ArrowDownFromArcIconSolid as ArrowDownFromArcIconSolidSharpDuotone, ArrowDownFromArcIconThin as ArrowDownFromArcIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownFromArcIconLightClassic,
    "regular": ArrowDownFromArcIconRegularClassic,
    "solid": ArrowDownFromArcIconSolidClassic,
    "thin": ArrowDownFromArcIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownFromArcIconDefaultDuotone,
    "light": ArrowDownFromArcIconLightDuotone,
    "regular": ArrowDownFromArcIconRegularDuotone,
    "thin": ArrowDownFromArcIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownFromArcIconLightSharp,
    "regular": ArrowDownFromArcIconRegularSharp,
    "solid": ArrowDownFromArcIconSolidSharp,
    "thin": ArrowDownFromArcIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownFromArcIconLightSharpDuotone,
    "regular": ArrowDownFromArcIconRegularSharpDuotone,
    "solid": ArrowDownFromArcIconSolidSharpDuotone,
    "thin": ArrowDownFromArcIconThinSharpDuotone,
  },
};

export const ArrowDownFromArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
