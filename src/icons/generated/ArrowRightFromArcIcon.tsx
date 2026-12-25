import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightFromArcIconLight as ArrowRightFromArcIconLightClassic, ArrowRightFromArcIconRegular as ArrowRightFromArcIconRegularClassic, ArrowRightFromArcIconSolid as ArrowRightFromArcIconSolidClassic, ArrowRightFromArcIconThin as ArrowRightFromArcIconThinClassic } from "../static/classic/a.js";
import { ArrowRightFromArcIconDefault as ArrowRightFromArcIconDefaultDuotone, ArrowRightFromArcIconLight as ArrowRightFromArcIconLightDuotone, ArrowRightFromArcIconRegular as ArrowRightFromArcIconRegularDuotone, ArrowRightFromArcIconThin as ArrowRightFromArcIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightFromArcIconLight as ArrowRightFromArcIconLightSharp, ArrowRightFromArcIconRegular as ArrowRightFromArcIconRegularSharp, ArrowRightFromArcIconSolid as ArrowRightFromArcIconSolidSharp, ArrowRightFromArcIconThin as ArrowRightFromArcIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightFromArcIconLight as ArrowRightFromArcIconLightSharpDuotone, ArrowRightFromArcIconRegular as ArrowRightFromArcIconRegularSharpDuotone, ArrowRightFromArcIconSolid as ArrowRightFromArcIconSolidSharpDuotone, ArrowRightFromArcIconThin as ArrowRightFromArcIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightFromArcIconLightClassic,
    "regular": ArrowRightFromArcIconRegularClassic,
    "solid": ArrowRightFromArcIconSolidClassic,
    "thin": ArrowRightFromArcIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightFromArcIconDefaultDuotone,
    "light": ArrowRightFromArcIconLightDuotone,
    "regular": ArrowRightFromArcIconRegularDuotone,
    "thin": ArrowRightFromArcIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightFromArcIconLightSharp,
    "regular": ArrowRightFromArcIconRegularSharp,
    "solid": ArrowRightFromArcIconSolidSharp,
    "thin": ArrowRightFromArcIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightFromArcIconLightSharpDuotone,
    "regular": ArrowRightFromArcIconRegularSharpDuotone,
    "solid": ArrowRightFromArcIconSolidSharpDuotone,
    "thin": ArrowRightFromArcIconThinSharpDuotone,
  },
};

export const ArrowRightFromArcIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
