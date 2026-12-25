import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TabletButtonIconLight as TabletButtonIconLightClassic, TabletButtonIconRegular as TabletButtonIconRegularClassic, TabletButtonIconSolid as TabletButtonIconSolidClassic, TabletButtonIconThin as TabletButtonIconThinClassic } from "../static/classic/t.js";
import { TabletButtonIconDefault as TabletButtonIconDefaultDuotone, TabletButtonIconLight as TabletButtonIconLightDuotone, TabletButtonIconRegular as TabletButtonIconRegularDuotone, TabletButtonIconThin as TabletButtonIconThinDuotone } from "../static/duotone/t.js";
import { TabletButtonIconLight as TabletButtonIconLightSharp, TabletButtonIconRegular as TabletButtonIconRegularSharp, TabletButtonIconSolid as TabletButtonIconSolidSharp, TabletButtonIconThin as TabletButtonIconThinSharp } from "../static/sharp/t.js";
import { TabletButtonIconLight as TabletButtonIconLightSharpDuotone, TabletButtonIconRegular as TabletButtonIconRegularSharpDuotone, TabletButtonIconSolid as TabletButtonIconSolidSharpDuotone, TabletButtonIconThin as TabletButtonIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TabletButtonIconLightClassic,
    "regular": TabletButtonIconRegularClassic,
    "solid": TabletButtonIconSolidClassic,
    "thin": TabletButtonIconThinClassic,
  },
  "duotone": {
    "default": TabletButtonIconDefaultDuotone,
    "light": TabletButtonIconLightDuotone,
    "regular": TabletButtonIconRegularDuotone,
    "thin": TabletButtonIconThinDuotone,
  },
  "sharp": {
    "light": TabletButtonIconLightSharp,
    "regular": TabletButtonIconRegularSharp,
    "solid": TabletButtonIconSolidSharp,
    "thin": TabletButtonIconThinSharp,
  },
  "sharp-duotone": {
    "light": TabletButtonIconLightSharpDuotone,
    "regular": TabletButtonIconRegularSharpDuotone,
    "solid": TabletButtonIconSolidSharpDuotone,
    "thin": TabletButtonIconThinSharpDuotone,
  },
};

export const TabletButtonIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
