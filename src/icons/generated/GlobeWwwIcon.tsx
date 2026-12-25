import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlobeWwwIconLight as GlobeWwwIconLightClassic, GlobeWwwIconRegular as GlobeWwwIconRegularClassic, GlobeWwwIconSolid as GlobeWwwIconSolidClassic, GlobeWwwIconThin as GlobeWwwIconThinClassic } from "../static/classic/g.js";
import { GlobeWwwIconDefault as GlobeWwwIconDefaultDuotone, GlobeWwwIconLight as GlobeWwwIconLightDuotone, GlobeWwwIconRegular as GlobeWwwIconRegularDuotone, GlobeWwwIconThin as GlobeWwwIconThinDuotone } from "../static/duotone/g.js";
import { GlobeWwwIconLight as GlobeWwwIconLightSharp, GlobeWwwIconRegular as GlobeWwwIconRegularSharp, GlobeWwwIconSolid as GlobeWwwIconSolidSharp, GlobeWwwIconThin as GlobeWwwIconThinSharp } from "../static/sharp/g.js";
import { GlobeWwwIconLight as GlobeWwwIconLightSharpDuotone, GlobeWwwIconRegular as GlobeWwwIconRegularSharpDuotone, GlobeWwwIconSolid as GlobeWwwIconSolidSharpDuotone, GlobeWwwIconThin as GlobeWwwIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlobeWwwIconLightClassic,
    "regular": GlobeWwwIconRegularClassic,
    "solid": GlobeWwwIconSolidClassic,
    "thin": GlobeWwwIconThinClassic,
  },
  "duotone": {
    "default": GlobeWwwIconDefaultDuotone,
    "light": GlobeWwwIconLightDuotone,
    "regular": GlobeWwwIconRegularDuotone,
    "thin": GlobeWwwIconThinDuotone,
  },
  "sharp": {
    "light": GlobeWwwIconLightSharp,
    "regular": GlobeWwwIconRegularSharp,
    "solid": GlobeWwwIconSolidSharp,
    "thin": GlobeWwwIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlobeWwwIconLightSharpDuotone,
    "regular": GlobeWwwIconRegularSharpDuotone,
    "solid": GlobeWwwIconSolidSharpDuotone,
    "thin": GlobeWwwIconThinSharpDuotone,
  },
};

export const GlobeWwwIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
