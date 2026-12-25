import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { GlobePointerIconLight as GlobePointerIconLightClassic, GlobePointerIconRegular as GlobePointerIconRegularClassic, GlobePointerIconSolid as GlobePointerIconSolidClassic, GlobePointerIconThin as GlobePointerIconThinClassic } from "../static/classic/g.js";
import { GlobePointerIconDefault as GlobePointerIconDefaultDuotone, GlobePointerIconLight as GlobePointerIconLightDuotone, GlobePointerIconRegular as GlobePointerIconRegularDuotone, GlobePointerIconThin as GlobePointerIconThinDuotone } from "../static/duotone/g.js";
import { GlobePointerIconLight as GlobePointerIconLightSharp, GlobePointerIconRegular as GlobePointerIconRegularSharp, GlobePointerIconSolid as GlobePointerIconSolidSharp, GlobePointerIconThin as GlobePointerIconThinSharp } from "../static/sharp/g.js";
import { GlobePointerIconLight as GlobePointerIconLightSharpDuotone, GlobePointerIconRegular as GlobePointerIconRegularSharpDuotone, GlobePointerIconSolid as GlobePointerIconSolidSharpDuotone, GlobePointerIconThin as GlobePointerIconThinSharpDuotone } from "../static/sharp-duotone/g.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": GlobePointerIconLightClassic,
    "regular": GlobePointerIconRegularClassic,
    "solid": GlobePointerIconSolidClassic,
    "thin": GlobePointerIconThinClassic,
  },
  "duotone": {
    "default": GlobePointerIconDefaultDuotone,
    "light": GlobePointerIconLightDuotone,
    "regular": GlobePointerIconRegularDuotone,
    "thin": GlobePointerIconThinDuotone,
  },
  "sharp": {
    "light": GlobePointerIconLightSharp,
    "regular": GlobePointerIconRegularSharp,
    "solid": GlobePointerIconSolidSharp,
    "thin": GlobePointerIconThinSharp,
  },
  "sharp-duotone": {
    "light": GlobePointerIconLightSharpDuotone,
    "regular": GlobePointerIconRegularSharpDuotone,
    "solid": GlobePointerIconSolidSharpDuotone,
    "thin": GlobePointerIconThinSharpDuotone,
  },
};

export const GlobePointerIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
