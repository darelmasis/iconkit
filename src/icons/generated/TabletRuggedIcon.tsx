import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TabletRuggedIconLight as TabletRuggedIconLightClassic, TabletRuggedIconRegular as TabletRuggedIconRegularClassic, TabletRuggedIconSolid as TabletRuggedIconSolidClassic, TabletRuggedIconThin as TabletRuggedIconThinClassic } from "../static/classic/t.js";
import { TabletRuggedIconDefault as TabletRuggedIconDefaultDuotone, TabletRuggedIconLight as TabletRuggedIconLightDuotone, TabletRuggedIconRegular as TabletRuggedIconRegularDuotone, TabletRuggedIconThin as TabletRuggedIconThinDuotone } from "../static/duotone/t.js";
import { TabletRuggedIconLight as TabletRuggedIconLightSharp, TabletRuggedIconRegular as TabletRuggedIconRegularSharp, TabletRuggedIconSolid as TabletRuggedIconSolidSharp, TabletRuggedIconThin as TabletRuggedIconThinSharp } from "../static/sharp/t.js";
import { TabletRuggedIconLight as TabletRuggedIconLightSharpDuotone, TabletRuggedIconRegular as TabletRuggedIconRegularSharpDuotone, TabletRuggedIconSolid as TabletRuggedIconSolidSharpDuotone, TabletRuggedIconThin as TabletRuggedIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TabletRuggedIconLightClassic,
    "regular": TabletRuggedIconRegularClassic,
    "solid": TabletRuggedIconSolidClassic,
    "thin": TabletRuggedIconThinClassic,
  },
  "duotone": {
    "default": TabletRuggedIconDefaultDuotone,
    "light": TabletRuggedIconLightDuotone,
    "regular": TabletRuggedIconRegularDuotone,
    "thin": TabletRuggedIconThinDuotone,
  },
  "sharp": {
    "light": TabletRuggedIconLightSharp,
    "regular": TabletRuggedIconRegularSharp,
    "solid": TabletRuggedIconSolidSharp,
    "thin": TabletRuggedIconThinSharp,
  },
  "sharp-duotone": {
    "light": TabletRuggedIconLightSharpDuotone,
    "regular": TabletRuggedIconRegularSharpDuotone,
    "solid": TabletRuggedIconSolidSharpDuotone,
    "thin": TabletRuggedIconThinSharpDuotone,
  },
};

export const TabletRuggedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
