import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TabletIconLight as TabletIconLightClassic, TabletIconRegular as TabletIconRegularClassic, TabletIconSolid as TabletIconSolidClassic, TabletIconThin as TabletIconThinClassic } from "../static/classic/t.js";
import { TabletIconDefault as TabletIconDefaultDuotone, TabletIconLight as TabletIconLightDuotone, TabletIconRegular as TabletIconRegularDuotone, TabletIconThin as TabletIconThinDuotone } from "../static/duotone/t.js";
import { TabletIconLight as TabletIconLightSharp, TabletIconRegular as TabletIconRegularSharp, TabletIconSolid as TabletIconSolidSharp, TabletIconThin as TabletIconThinSharp } from "../static/sharp/t.js";
import { TabletIconLight as TabletIconLightSharpDuotone, TabletIconRegular as TabletIconRegularSharpDuotone, TabletIconSolid as TabletIconSolidSharpDuotone, TabletIconThin as TabletIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TabletIconLightClassic,
    "regular": TabletIconRegularClassic,
    "solid": TabletIconSolidClassic,
    "thin": TabletIconThinClassic,
  },
  "duotone": {
    "default": TabletIconDefaultDuotone,
    "light": TabletIconLightDuotone,
    "regular": TabletIconRegularDuotone,
    "thin": TabletIconThinDuotone,
  },
  "sharp": {
    "light": TabletIconLightSharp,
    "regular": TabletIconRegularSharp,
    "solid": TabletIconSolidSharp,
    "thin": TabletIconThinSharp,
  },
  "sharp-duotone": {
    "light": TabletIconLightSharpDuotone,
    "regular": TabletIconRegularSharpDuotone,
    "solid": TabletIconSolidSharpDuotone,
    "thin": TabletIconThinSharpDuotone,
  },
};

export const TabletIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
