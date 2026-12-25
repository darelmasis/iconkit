import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LungsIconLight as LungsIconLightClassic, LungsIconRegular as LungsIconRegularClassic, LungsIconSolid as LungsIconSolidClassic, LungsIconThin as LungsIconThinClassic } from "../static/classic/l.js";
import { LungsIconDefault as LungsIconDefaultDuotone, LungsIconLight as LungsIconLightDuotone, LungsIconRegular as LungsIconRegularDuotone, LungsIconThin as LungsIconThinDuotone } from "../static/duotone/l.js";
import { LungsIconLight as LungsIconLightSharp, LungsIconRegular as LungsIconRegularSharp, LungsIconSolid as LungsIconSolidSharp, LungsIconThin as LungsIconThinSharp } from "../static/sharp/l.js";
import { LungsIconLight as LungsIconLightSharpDuotone, LungsIconRegular as LungsIconRegularSharpDuotone, LungsIconSolid as LungsIconSolidSharpDuotone, LungsIconThin as LungsIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LungsIconLightClassic,
    "regular": LungsIconRegularClassic,
    "solid": LungsIconSolidClassic,
    "thin": LungsIconThinClassic,
  },
  "duotone": {
    "default": LungsIconDefaultDuotone,
    "light": LungsIconLightDuotone,
    "regular": LungsIconRegularDuotone,
    "thin": LungsIconThinDuotone,
  },
  "sharp": {
    "light": LungsIconLightSharp,
    "regular": LungsIconRegularSharp,
    "solid": LungsIconSolidSharp,
    "thin": LungsIconThinSharp,
  },
  "sharp-duotone": {
    "light": LungsIconLightSharpDuotone,
    "regular": LungsIconRegularSharpDuotone,
    "solid": LungsIconSolidSharpDuotone,
    "thin": LungsIconThinSharpDuotone,
  },
};

export const LungsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
