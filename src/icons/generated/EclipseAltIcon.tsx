import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EclipseAltIconLight as EclipseAltIconLightClassic, EclipseAltIconRegular as EclipseAltIconRegularClassic, EclipseAltIconSolid as EclipseAltIconSolidClassic, EclipseAltIconThin as EclipseAltIconThinClassic } from "../static/classic/e.js";
import { EclipseAltIconDefault as EclipseAltIconDefaultDuotone, EclipseAltIconLight as EclipseAltIconLightDuotone, EclipseAltIconRegular as EclipseAltIconRegularDuotone, EclipseAltIconThin as EclipseAltIconThinDuotone } from "../static/duotone/e.js";
import { EclipseAltIconLight as EclipseAltIconLightSharp, EclipseAltIconRegular as EclipseAltIconRegularSharp, EclipseAltIconSolid as EclipseAltIconSolidSharp, EclipseAltIconThin as EclipseAltIconThinSharp } from "../static/sharp/e.js";
import { EclipseAltIconLight as EclipseAltIconLightSharpDuotone, EclipseAltIconRegular as EclipseAltIconRegularSharpDuotone, EclipseAltIconSolid as EclipseAltIconSolidSharpDuotone, EclipseAltIconThin as EclipseAltIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EclipseAltIconLightClassic,
    "regular": EclipseAltIconRegularClassic,
    "solid": EclipseAltIconSolidClassic,
    "thin": EclipseAltIconThinClassic,
  },
  "duotone": {
    "default": EclipseAltIconDefaultDuotone,
    "light": EclipseAltIconLightDuotone,
    "regular": EclipseAltIconRegularDuotone,
    "thin": EclipseAltIconThinDuotone,
  },
  "sharp": {
    "light": EclipseAltIconLightSharp,
    "regular": EclipseAltIconRegularSharp,
    "solid": EclipseAltIconSolidSharp,
    "thin": EclipseAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": EclipseAltIconLightSharpDuotone,
    "regular": EclipseAltIconRegularSharpDuotone,
    "solid": EclipseAltIconSolidSharpDuotone,
    "thin": EclipseAltIconThinSharpDuotone,
  },
};

export const EclipseAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
