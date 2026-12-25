import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GbpIconLight as GbpIconLightClassic, GbpIconRegular as GbpIconRegularClassic, GbpIconSolid as GbpIconSolidClassic, GbpIconThin as GbpIconThinClassic } from "../static/classic/g.js";
import { GbpIconDefault as GbpIconDefaultDuotone, GbpIconLight as GbpIconLightDuotone, GbpIconRegular as GbpIconRegularDuotone, GbpIconThin as GbpIconThinDuotone } from "../static/duotone/g.js";
import { GbpIconLight as GbpIconLightSharp, GbpIconRegular as GbpIconRegularSharp, GbpIconSolid as GbpIconSolidSharp, GbpIconThin as GbpIconThinSharp } from "../static/sharp/g.js";
import { GbpIconLight as GbpIconLightSharpDuotone, GbpIconRegular as GbpIconRegularSharpDuotone, GbpIconSolid as GbpIconSolidSharpDuotone, GbpIconThin as GbpIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GbpIconLightClassic,
    "regular": GbpIconRegularClassic,
    "solid": GbpIconSolidClassic,
    "thin": GbpIconThinClassic,
  },
  "duotone": {
    "default": GbpIconDefaultDuotone,
    "light": GbpIconLightDuotone,
    "regular": GbpIconRegularDuotone,
    "thin": GbpIconThinDuotone,
  },
  "sharp": {
    "light": GbpIconLightSharp,
    "regular": GbpIconRegularSharp,
    "solid": GbpIconSolidSharp,
    "thin": GbpIconThinSharp,
  },
  "sharp-duotone": {
    "light": GbpIconLightSharpDuotone,
    "regular": GbpIconRegularSharpDuotone,
    "solid": GbpIconSolidSharpDuotone,
    "thin": GbpIconThinSharpDuotone,
  },
};

export const GbpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
