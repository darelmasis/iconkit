import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlobeStandIconLight as GlobeStandIconLightClassic, GlobeStandIconRegular as GlobeStandIconRegularClassic, GlobeStandIconSolid as GlobeStandIconSolidClassic, GlobeStandIconThin as GlobeStandIconThinClassic } from "../static/classic/g.js";
import { GlobeStandIconDefault as GlobeStandIconDefaultDuotone, GlobeStandIconLight as GlobeStandIconLightDuotone, GlobeStandIconRegular as GlobeStandIconRegularDuotone, GlobeStandIconThin as GlobeStandIconThinDuotone } from "../static/duotone/g.js";
import { GlobeStandIconLight as GlobeStandIconLightSharp, GlobeStandIconRegular as GlobeStandIconRegularSharp, GlobeStandIconSolid as GlobeStandIconSolidSharp, GlobeStandIconThin as GlobeStandIconThinSharp } from "../static/sharp/g.js";
import { GlobeStandIconLight as GlobeStandIconLightSharpDuotone, GlobeStandIconRegular as GlobeStandIconRegularSharpDuotone, GlobeStandIconSolid as GlobeStandIconSolidSharpDuotone, GlobeStandIconThin as GlobeStandIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlobeStandIconLightClassic,
    "regular": GlobeStandIconRegularClassic,
    "solid": GlobeStandIconSolidClassic,
    "thin": GlobeStandIconThinClassic,
  },
  "duotone": {
    "default": GlobeStandIconDefaultDuotone,
    "light": GlobeStandIconLightDuotone,
    "regular": GlobeStandIconRegularDuotone,
    "thin": GlobeStandIconThinDuotone,
  },
  "sharp": {
    "light": GlobeStandIconLightSharp,
    "regular": GlobeStandIconRegularSharp,
    "solid": GlobeStandIconSolidSharp,
    "thin": GlobeStandIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlobeStandIconLightSharpDuotone,
    "regular": GlobeStandIconRegularSharpDuotone,
    "solid": GlobeStandIconSolidSharpDuotone,
    "thin": GlobeStandIconThinSharpDuotone,
  },
};

export const GlobeStandIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
