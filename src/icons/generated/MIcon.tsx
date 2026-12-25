import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MIconLight as MIconLightClassic, MIconRegular as MIconRegularClassic, MIconSolid as MIconSolidClassic, MIconThin as MIconThinClassic } from "../static/classic/m.js";
import { MIconLight as MIconLightDuotone, MIconRegular as MIconRegularDuotone, MIconThin as MIconThinDuotone } from "../static/duotone/m.js";
import { MIconLight as MIconLightSharp, MIconRegular as MIconRegularSharp, MIconSolid as MIconSolidSharp, MIconThin as MIconThinSharp } from "../static/sharp/m.js";
import { MIconLight as MIconLightSharpDuotone, MIconRegular as MIconRegularSharpDuotone, MIconThin as MIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MIconLightClassic,
    "regular": MIconRegularClassic,
    "solid": MIconSolidClassic,
    "thin": MIconThinClassic,
  },
  "duotone": {
    "light": MIconLightDuotone,
    "regular": MIconRegularDuotone,
    "thin": MIconThinDuotone,
  },
  "sharp": {
    "light": MIconLightSharp,
    "regular": MIconRegularSharp,
    "solid": MIconSolidSharp,
    "thin": MIconThinSharp,
  },
  "sharp-duotone": {
    "light": MIconLightSharpDuotone,
    "regular": MIconRegularSharpDuotone,
    "thin": MIconThinSharpDuotone,
  },
};

export const MIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
