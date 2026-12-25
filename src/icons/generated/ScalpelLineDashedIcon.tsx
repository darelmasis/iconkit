import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ScalpelLineDashedIconLight as ScalpelLineDashedIconLightClassic, ScalpelLineDashedIconRegular as ScalpelLineDashedIconRegularClassic, ScalpelLineDashedIconSolid as ScalpelLineDashedIconSolidClassic, ScalpelLineDashedIconThin as ScalpelLineDashedIconThinClassic } from "../static/classic/s.js";
import { ScalpelLineDashedIconDefault as ScalpelLineDashedIconDefaultDuotone, ScalpelLineDashedIconLight as ScalpelLineDashedIconLightDuotone, ScalpelLineDashedIconRegular as ScalpelLineDashedIconRegularDuotone, ScalpelLineDashedIconThin as ScalpelLineDashedIconThinDuotone } from "../static/duotone/s.js";
import { ScalpelLineDashedIconLight as ScalpelLineDashedIconLightSharp, ScalpelLineDashedIconRegular as ScalpelLineDashedIconRegularSharp, ScalpelLineDashedIconSolid as ScalpelLineDashedIconSolidSharp, ScalpelLineDashedIconThin as ScalpelLineDashedIconThinSharp } from "../static/sharp/s.js";
import { ScalpelLineDashedIconLight as ScalpelLineDashedIconLightSharpDuotone, ScalpelLineDashedIconRegular as ScalpelLineDashedIconRegularSharpDuotone, ScalpelLineDashedIconSolid as ScalpelLineDashedIconSolidSharpDuotone, ScalpelLineDashedIconThin as ScalpelLineDashedIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ScalpelLineDashedIconLightClassic,
    "regular": ScalpelLineDashedIconRegularClassic,
    "solid": ScalpelLineDashedIconSolidClassic,
    "thin": ScalpelLineDashedIconThinClassic,
  },
  "duotone": {
    "default": ScalpelLineDashedIconDefaultDuotone,
    "light": ScalpelLineDashedIconLightDuotone,
    "regular": ScalpelLineDashedIconRegularDuotone,
    "thin": ScalpelLineDashedIconThinDuotone,
  },
  "sharp": {
    "light": ScalpelLineDashedIconLightSharp,
    "regular": ScalpelLineDashedIconRegularSharp,
    "solid": ScalpelLineDashedIconSolidSharp,
    "thin": ScalpelLineDashedIconThinSharp,
  },
  "sharp-duotone": {
    "light": ScalpelLineDashedIconLightSharpDuotone,
    "regular": ScalpelLineDashedIconRegularSharpDuotone,
    "solid": ScalpelLineDashedIconSolidSharpDuotone,
    "thin": ScalpelLineDashedIconThinSharpDuotone,
  },
};

export const ScalpelLineDashedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
