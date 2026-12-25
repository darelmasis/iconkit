import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HillAvalancheIconLight as HillAvalancheIconLightClassic, HillAvalancheIconRegular as HillAvalancheIconRegularClassic, HillAvalancheIconSolid as HillAvalancheIconSolidClassic, HillAvalancheIconThin as HillAvalancheIconThinClassic } from "../static/classic/h.js";
import { HillAvalancheIconDefault as HillAvalancheIconDefaultDuotone, HillAvalancheIconLight as HillAvalancheIconLightDuotone, HillAvalancheIconRegular as HillAvalancheIconRegularDuotone, HillAvalancheIconThin as HillAvalancheIconThinDuotone } from "../static/duotone/h.js";
import { HillAvalancheIconLight as HillAvalancheIconLightSharp, HillAvalancheIconRegular as HillAvalancheIconRegularSharp, HillAvalancheIconSolid as HillAvalancheIconSolidSharp, HillAvalancheIconThin as HillAvalancheIconThinSharp } from "../static/sharp/h.js";
import { HillAvalancheIconLight as HillAvalancheIconLightSharpDuotone, HillAvalancheIconRegular as HillAvalancheIconRegularSharpDuotone, HillAvalancheIconSolid as HillAvalancheIconSolidSharpDuotone, HillAvalancheIconThin as HillAvalancheIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HillAvalancheIconLightClassic,
    "regular": HillAvalancheIconRegularClassic,
    "solid": HillAvalancheIconSolidClassic,
    "thin": HillAvalancheIconThinClassic,
  },
  "duotone": {
    "default": HillAvalancheIconDefaultDuotone,
    "light": HillAvalancheIconLightDuotone,
    "regular": HillAvalancheIconRegularDuotone,
    "thin": HillAvalancheIconThinDuotone,
  },
  "sharp": {
    "light": HillAvalancheIconLightSharp,
    "regular": HillAvalancheIconRegularSharp,
    "solid": HillAvalancheIconSolidSharp,
    "thin": HillAvalancheIconThinSharp,
  },
  "sharp-duotone": {
    "light": HillAvalancheIconLightSharpDuotone,
    "regular": HillAvalancheIconRegularSharpDuotone,
    "solid": HillAvalancheIconSolidSharpDuotone,
    "thin": HillAvalancheIconThinSharpDuotone,
  },
};

export const HillAvalancheIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
