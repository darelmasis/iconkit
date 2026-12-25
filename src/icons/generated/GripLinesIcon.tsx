import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GripLinesIconLight as GripLinesIconLightClassic, GripLinesIconRegular as GripLinesIconRegularClassic, GripLinesIconSolid as GripLinesIconSolidClassic, GripLinesIconThin as GripLinesIconThinClassic } from "../static/classic/g.js";
import { GripLinesIconDefault as GripLinesIconDefaultDuotone, GripLinesIconLight as GripLinesIconLightDuotone, GripLinesIconRegular as GripLinesIconRegularDuotone, GripLinesIconThin as GripLinesIconThinDuotone } from "../static/duotone/g.js";
import { GripLinesIconLight as GripLinesIconLightSharp, GripLinesIconRegular as GripLinesIconRegularSharp, GripLinesIconSolid as GripLinesIconSolidSharp, GripLinesIconThin as GripLinesIconThinSharp } from "../static/sharp/g.js";
import { GripLinesIconLight as GripLinesIconLightSharpDuotone, GripLinesIconRegular as GripLinesIconRegularSharpDuotone, GripLinesIconSolid as GripLinesIconSolidSharpDuotone, GripLinesIconThin as GripLinesIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GripLinesIconLightClassic,
    "regular": GripLinesIconRegularClassic,
    "solid": GripLinesIconSolidClassic,
    "thin": GripLinesIconThinClassic,
  },
  "duotone": {
    "default": GripLinesIconDefaultDuotone,
    "light": GripLinesIconLightDuotone,
    "regular": GripLinesIconRegularDuotone,
    "thin": GripLinesIconThinDuotone,
  },
  "sharp": {
    "light": GripLinesIconLightSharp,
    "regular": GripLinesIconRegularSharp,
    "solid": GripLinesIconSolidSharp,
    "thin": GripLinesIconThinSharp,
  },
  "sharp-duotone": {
    "light": GripLinesIconLightSharpDuotone,
    "regular": GripLinesIconRegularSharpDuotone,
    "solid": GripLinesIconSolidSharpDuotone,
    "thin": GripLinesIconThinSharpDuotone,
  },
};

export const GripLinesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
