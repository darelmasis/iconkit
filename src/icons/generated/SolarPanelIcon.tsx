import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SolarPanelIconLight as SolarPanelIconLightClassic, SolarPanelIconRegular as SolarPanelIconRegularClassic, SolarPanelIconSolid as SolarPanelIconSolidClassic, SolarPanelIconThin as SolarPanelIconThinClassic } from "../static/classic/s.js";
import { SolarPanelIconDefault as SolarPanelIconDefaultDuotone, SolarPanelIconLight as SolarPanelIconLightDuotone, SolarPanelIconRegular as SolarPanelIconRegularDuotone, SolarPanelIconThin as SolarPanelIconThinDuotone } from "../static/duotone/s.js";
import { SolarPanelIconLight as SolarPanelIconLightSharp, SolarPanelIconRegular as SolarPanelIconRegularSharp, SolarPanelIconSolid as SolarPanelIconSolidSharp, SolarPanelIconThin as SolarPanelIconThinSharp } from "../static/sharp/s.js";
import { SolarPanelIconLight as SolarPanelIconLightSharpDuotone, SolarPanelIconRegular as SolarPanelIconRegularSharpDuotone, SolarPanelIconSolid as SolarPanelIconSolidSharpDuotone, SolarPanelIconThin as SolarPanelIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SolarPanelIconLightClassic,
    "regular": SolarPanelIconRegularClassic,
    "solid": SolarPanelIconSolidClassic,
    "thin": SolarPanelIconThinClassic,
  },
  "duotone": {
    "default": SolarPanelIconDefaultDuotone,
    "light": SolarPanelIconLightDuotone,
    "regular": SolarPanelIconRegularDuotone,
    "thin": SolarPanelIconThinDuotone,
  },
  "sharp": {
    "light": SolarPanelIconLightSharp,
    "regular": SolarPanelIconRegularSharp,
    "solid": SolarPanelIconSolidSharp,
    "thin": SolarPanelIconThinSharp,
  },
  "sharp-duotone": {
    "light": SolarPanelIconLightSharpDuotone,
    "regular": SolarPanelIconRegularSharpDuotone,
    "solid": SolarPanelIconSolidSharpDuotone,
    "thin": SolarPanelIconThinSharpDuotone,
  },
};

export const SolarPanelIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
