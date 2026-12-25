import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownToArcIconLight as ArrowDownToArcIconLightClassic, ArrowDownToArcIconRegular as ArrowDownToArcIconRegularClassic, ArrowDownToArcIconSolid as ArrowDownToArcIconSolidClassic, ArrowDownToArcIconThin as ArrowDownToArcIconThinClassic } from "../static/classic/a.js";
import { ArrowDownToArcIconDefault as ArrowDownToArcIconDefaultDuotone, ArrowDownToArcIconLight as ArrowDownToArcIconLightDuotone, ArrowDownToArcIconRegular as ArrowDownToArcIconRegularDuotone, ArrowDownToArcIconThin as ArrowDownToArcIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownToArcIconLight as ArrowDownToArcIconLightSharp, ArrowDownToArcIconRegular as ArrowDownToArcIconRegularSharp, ArrowDownToArcIconSolid as ArrowDownToArcIconSolidSharp, ArrowDownToArcIconThin as ArrowDownToArcIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownToArcIconLight as ArrowDownToArcIconLightSharpDuotone, ArrowDownToArcIconRegular as ArrowDownToArcIconRegularSharpDuotone, ArrowDownToArcIconSolid as ArrowDownToArcIconSolidSharpDuotone, ArrowDownToArcIconThin as ArrowDownToArcIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownToArcIconLightClassic,
    "regular": ArrowDownToArcIconRegularClassic,
    "solid": ArrowDownToArcIconSolidClassic,
    "thin": ArrowDownToArcIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownToArcIconDefaultDuotone,
    "light": ArrowDownToArcIconLightDuotone,
    "regular": ArrowDownToArcIconRegularDuotone,
    "thin": ArrowDownToArcIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownToArcIconLightSharp,
    "regular": ArrowDownToArcIconRegularSharp,
    "solid": ArrowDownToArcIconSolidSharp,
    "thin": ArrowDownToArcIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownToArcIconLightSharpDuotone,
    "regular": ArrowDownToArcIconRegularSharpDuotone,
    "solid": ArrowDownToArcIconSolidSharpDuotone,
    "thin": ArrowDownToArcIconThinSharpDuotone,
  },
};

export const ArrowDownToArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
