import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TabletAltIconLight as TabletAltIconLightClassic, TabletAltIconRegular as TabletAltIconRegularClassic, TabletAltIconSolid as TabletAltIconSolidClassic, TabletAltIconThin as TabletAltIconThinClassic } from "../static/classic/t.js";
import { TabletAltIconDefault as TabletAltIconDefaultDuotone, TabletAltIconLight as TabletAltIconLightDuotone, TabletAltIconRegular as TabletAltIconRegularDuotone, TabletAltIconThin as TabletAltIconThinDuotone } from "../static/duotone/t.js";
import { TabletAltIconLight as TabletAltIconLightSharp, TabletAltIconRegular as TabletAltIconRegularSharp, TabletAltIconSolid as TabletAltIconSolidSharp, TabletAltIconThin as TabletAltIconThinSharp } from "../static/sharp/t.js";
import { TabletAltIconLight as TabletAltIconLightSharpDuotone, TabletAltIconRegular as TabletAltIconRegularSharpDuotone, TabletAltIconSolid as TabletAltIconSolidSharpDuotone, TabletAltIconThin as TabletAltIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TabletAltIconLightClassic,
    "regular": TabletAltIconRegularClassic,
    "solid": TabletAltIconSolidClassic,
    "thin": TabletAltIconThinClassic,
  },
  "duotone": {
    "default": TabletAltIconDefaultDuotone,
    "light": TabletAltIconLightDuotone,
    "regular": TabletAltIconRegularDuotone,
    "thin": TabletAltIconThinDuotone,
  },
  "sharp": {
    "light": TabletAltIconLightSharp,
    "regular": TabletAltIconRegularSharp,
    "solid": TabletAltIconSolidSharp,
    "thin": TabletAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": TabletAltIconLightSharpDuotone,
    "regular": TabletAltIconRegularSharpDuotone,
    "solid": TabletAltIconSolidSharpDuotone,
    "thin": TabletAltIconThinSharpDuotone,
  },
};

export const TabletAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
