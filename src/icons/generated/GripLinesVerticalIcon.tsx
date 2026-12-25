import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GripLinesVerticalIconLight as GripLinesVerticalIconLightClassic, GripLinesVerticalIconRegular as GripLinesVerticalIconRegularClassic, GripLinesVerticalIconSolid as GripLinesVerticalIconSolidClassic, GripLinesVerticalIconThin as GripLinesVerticalIconThinClassic } from "../static/classic/g.js";
import { GripLinesVerticalIconDefault as GripLinesVerticalIconDefaultDuotone, GripLinesVerticalIconLight as GripLinesVerticalIconLightDuotone, GripLinesVerticalIconRegular as GripLinesVerticalIconRegularDuotone, GripLinesVerticalIconThin as GripLinesVerticalIconThinDuotone } from "../static/duotone/g.js";
import { GripLinesVerticalIconLight as GripLinesVerticalIconLightSharp, GripLinesVerticalIconRegular as GripLinesVerticalIconRegularSharp, GripLinesVerticalIconSolid as GripLinesVerticalIconSolidSharp, GripLinesVerticalIconThin as GripLinesVerticalIconThinSharp } from "../static/sharp/g.js";
import { GripLinesVerticalIconLight as GripLinesVerticalIconLightSharpDuotone, GripLinesVerticalIconRegular as GripLinesVerticalIconRegularSharpDuotone, GripLinesVerticalIconSolid as GripLinesVerticalIconSolidSharpDuotone, GripLinesVerticalIconThin as GripLinesVerticalIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GripLinesVerticalIconLightClassic,
    "regular": GripLinesVerticalIconRegularClassic,
    "solid": GripLinesVerticalIconSolidClassic,
    "thin": GripLinesVerticalIconThinClassic,
  },
  "duotone": {
    "default": GripLinesVerticalIconDefaultDuotone,
    "light": GripLinesVerticalIconLightDuotone,
    "regular": GripLinesVerticalIconRegularDuotone,
    "thin": GripLinesVerticalIconThinDuotone,
  },
  "sharp": {
    "light": GripLinesVerticalIconLightSharp,
    "regular": GripLinesVerticalIconRegularSharp,
    "solid": GripLinesVerticalIconSolidSharp,
    "thin": GripLinesVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": GripLinesVerticalIconLightSharpDuotone,
    "regular": GripLinesVerticalIconRegularSharpDuotone,
    "solid": GripLinesVerticalIconSolidSharpDuotone,
    "thin": GripLinesVerticalIconThinSharpDuotone,
  },
};

export const GripLinesVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
