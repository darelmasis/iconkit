import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PanelFireIconLight as PanelFireIconLightClassic, PanelFireIconRegular as PanelFireIconRegularClassic, PanelFireIconSolid as PanelFireIconSolidClassic, PanelFireIconThin as PanelFireIconThinClassic } from "../static/classic/p.js";
import { PanelFireIconDefault as PanelFireIconDefaultDuotone, PanelFireIconLight as PanelFireIconLightDuotone, PanelFireIconRegular as PanelFireIconRegularDuotone, PanelFireIconThin as PanelFireIconThinDuotone } from "../static/duotone/p.js";
import { PanelFireIconLight as PanelFireIconLightSharp, PanelFireIconRegular as PanelFireIconRegularSharp, PanelFireIconSolid as PanelFireIconSolidSharp, PanelFireIconThin as PanelFireIconThinSharp } from "../static/sharp/p.js";
import { PanelFireIconLight as PanelFireIconLightSharpDuotone, PanelFireIconRegular as PanelFireIconRegularSharpDuotone, PanelFireIconSolid as PanelFireIconSolidSharpDuotone, PanelFireIconThin as PanelFireIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PanelFireIconLightClassic,
    "regular": PanelFireIconRegularClassic,
    "solid": PanelFireIconSolidClassic,
    "thin": PanelFireIconThinClassic,
  },
  "duotone": {
    "default": PanelFireIconDefaultDuotone,
    "light": PanelFireIconLightDuotone,
    "regular": PanelFireIconRegularDuotone,
    "thin": PanelFireIconThinDuotone,
  },
  "sharp": {
    "light": PanelFireIconLightSharp,
    "regular": PanelFireIconRegularSharp,
    "solid": PanelFireIconSolidSharp,
    "thin": PanelFireIconThinSharp,
  },
  "sharp-duotone": {
    "light": PanelFireIconLightSharpDuotone,
    "regular": PanelFireIconRegularSharpDuotone,
    "solid": PanelFireIconSolidSharpDuotone,
    "thin": PanelFireIconThinSharpDuotone,
  },
};

export const PanelFireIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
