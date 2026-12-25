import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftFromArcIconLight as ArrowLeftFromArcIconLightClassic, ArrowLeftFromArcIconRegular as ArrowLeftFromArcIconRegularClassic, ArrowLeftFromArcIconSolid as ArrowLeftFromArcIconSolidClassic, ArrowLeftFromArcIconThin as ArrowLeftFromArcIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftFromArcIconDefault as ArrowLeftFromArcIconDefaultDuotone, ArrowLeftFromArcIconLight as ArrowLeftFromArcIconLightDuotone, ArrowLeftFromArcIconRegular as ArrowLeftFromArcIconRegularDuotone, ArrowLeftFromArcIconThin as ArrowLeftFromArcIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftFromArcIconLight as ArrowLeftFromArcIconLightSharp, ArrowLeftFromArcIconRegular as ArrowLeftFromArcIconRegularSharp, ArrowLeftFromArcIconSolid as ArrowLeftFromArcIconSolidSharp, ArrowLeftFromArcIconThin as ArrowLeftFromArcIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftFromArcIconLight as ArrowLeftFromArcIconLightSharpDuotone, ArrowLeftFromArcIconRegular as ArrowLeftFromArcIconRegularSharpDuotone, ArrowLeftFromArcIconSolid as ArrowLeftFromArcIconSolidSharpDuotone, ArrowLeftFromArcIconThin as ArrowLeftFromArcIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftFromArcIconLightClassic,
    "regular": ArrowLeftFromArcIconRegularClassic,
    "solid": ArrowLeftFromArcIconSolidClassic,
    "thin": ArrowLeftFromArcIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftFromArcIconDefaultDuotone,
    "light": ArrowLeftFromArcIconLightDuotone,
    "regular": ArrowLeftFromArcIconRegularDuotone,
    "thin": ArrowLeftFromArcIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftFromArcIconLightSharp,
    "regular": ArrowLeftFromArcIconRegularSharp,
    "solid": ArrowLeftFromArcIconSolidSharp,
    "thin": ArrowLeftFromArcIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftFromArcIconLightSharpDuotone,
    "regular": ArrowLeftFromArcIconRegularSharpDuotone,
    "solid": ArrowLeftFromArcIconSolidSharpDuotone,
    "thin": ArrowLeftFromArcIconThinSharpDuotone,
  },
};

export const ArrowLeftFromArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
