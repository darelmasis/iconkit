import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MenorahIconLight as MenorahIconLightClassic, MenorahIconRegular as MenorahIconRegularClassic, MenorahIconSolid as MenorahIconSolidClassic, MenorahIconThin as MenorahIconThinClassic } from "../static/classic/m.js";
import { MenorahIconDefault as MenorahIconDefaultDuotone, MenorahIconLight as MenorahIconLightDuotone, MenorahIconRegular as MenorahIconRegularDuotone, MenorahIconThin as MenorahIconThinDuotone } from "../static/duotone/m.js";
import { MenorahIconLight as MenorahIconLightSharp, MenorahIconRegular as MenorahIconRegularSharp, MenorahIconSolid as MenorahIconSolidSharp, MenorahIconThin as MenorahIconThinSharp } from "../static/sharp/m.js";
import { MenorahIconLight as MenorahIconLightSharpDuotone, MenorahIconRegular as MenorahIconRegularSharpDuotone, MenorahIconSolid as MenorahIconSolidSharpDuotone, MenorahIconThin as MenorahIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MenorahIconLightClassic,
    "regular": MenorahIconRegularClassic,
    "solid": MenorahIconSolidClassic,
    "thin": MenorahIconThinClassic,
  },
  "duotone": {
    "default": MenorahIconDefaultDuotone,
    "light": MenorahIconLightDuotone,
    "regular": MenorahIconRegularDuotone,
    "thin": MenorahIconThinDuotone,
  },
  "sharp": {
    "light": MenorahIconLightSharp,
    "regular": MenorahIconRegularSharp,
    "solid": MenorahIconSolidSharp,
    "thin": MenorahIconThinSharp,
  },
  "sharp-duotone": {
    "light": MenorahIconLightSharpDuotone,
    "regular": MenorahIconRegularSharpDuotone,
    "solid": MenorahIconSolidSharpDuotone,
    "thin": MenorahIconThinSharpDuotone,
  },
};

export const MenorahIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
