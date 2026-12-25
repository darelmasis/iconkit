import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { EclipseIconLight as EclipseIconLightClassic, EclipseIconRegular as EclipseIconRegularClassic, EclipseIconSolid as EclipseIconSolidClassic, EclipseIconThin as EclipseIconThinClassic } from "../static/classic/e.js";
import { EclipseIconDefault as EclipseIconDefaultDuotone, EclipseIconLight as EclipseIconLightDuotone, EclipseIconRegular as EclipseIconRegularDuotone, EclipseIconThin as EclipseIconThinDuotone } from "../static/duotone/e.js";
import { EclipseIconLight as EclipseIconLightSharp, EclipseIconRegular as EclipseIconRegularSharp, EclipseIconSolid as EclipseIconSolidSharp, EclipseIconThin as EclipseIconThinSharp } from "../static/sharp/e.js";
import { EclipseIconLight as EclipseIconLightSharpDuotone, EclipseIconRegular as EclipseIconRegularSharpDuotone, EclipseIconSolid as EclipseIconSolidSharpDuotone, EclipseIconThin as EclipseIconThinSharpDuotone } from "../static/sharp-duotone/e.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": EclipseIconLightClassic,
    "regular": EclipseIconRegularClassic,
    "solid": EclipseIconSolidClassic,
    "thin": EclipseIconThinClassic,
  },
  "duotone": {
    "default": EclipseIconDefaultDuotone,
    "light": EclipseIconLightDuotone,
    "regular": EclipseIconRegularDuotone,
    "thin": EclipseIconThinDuotone,
  },
  "sharp": {
    "light": EclipseIconLightSharp,
    "regular": EclipseIconRegularSharp,
    "solid": EclipseIconSolidSharp,
    "thin": EclipseIconThinSharp,
  },
  "sharp-duotone": {
    "light": EclipseIconLightSharpDuotone,
    "regular": EclipseIconRegularSharpDuotone,
    "solid": EclipseIconSolidSharpDuotone,
    "thin": EclipseIconThinSharpDuotone,
  },
};

export const EclipseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
