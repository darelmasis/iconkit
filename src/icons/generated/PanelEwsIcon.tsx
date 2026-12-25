import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PanelEwsIconLight as PanelEwsIconLightClassic, PanelEwsIconRegular as PanelEwsIconRegularClassic, PanelEwsIconSolid as PanelEwsIconSolidClassic, PanelEwsIconThin as PanelEwsIconThinClassic } from "../static/classic/p.js";
import { PanelEwsIconDefault as PanelEwsIconDefaultDuotone, PanelEwsIconLight as PanelEwsIconLightDuotone, PanelEwsIconRegular as PanelEwsIconRegularDuotone, PanelEwsIconThin as PanelEwsIconThinDuotone } from "../static/duotone/p.js";
import { PanelEwsIconLight as PanelEwsIconLightSharp, PanelEwsIconRegular as PanelEwsIconRegularSharp, PanelEwsIconSolid as PanelEwsIconSolidSharp, PanelEwsIconThin as PanelEwsIconThinSharp } from "../static/sharp/p.js";
import { PanelEwsIconLight as PanelEwsIconLightSharpDuotone, PanelEwsIconRegular as PanelEwsIconRegularSharpDuotone, PanelEwsIconSolid as PanelEwsIconSolidSharpDuotone, PanelEwsIconThin as PanelEwsIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PanelEwsIconLightClassic,
    "regular": PanelEwsIconRegularClassic,
    "solid": PanelEwsIconSolidClassic,
    "thin": PanelEwsIconThinClassic,
  },
  "duotone": {
    "default": PanelEwsIconDefaultDuotone,
    "light": PanelEwsIconLightDuotone,
    "regular": PanelEwsIconRegularDuotone,
    "thin": PanelEwsIconThinDuotone,
  },
  "sharp": {
    "light": PanelEwsIconLightSharp,
    "regular": PanelEwsIconRegularSharp,
    "solid": PanelEwsIconSolidSharp,
    "thin": PanelEwsIconThinSharp,
  },
  "sharp-duotone": {
    "light": PanelEwsIconLightSharpDuotone,
    "regular": PanelEwsIconRegularSharpDuotone,
    "solid": PanelEwsIconSolidSharpDuotone,
    "thin": PanelEwsIconThinSharpDuotone,
  },
};

export const PanelEwsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
