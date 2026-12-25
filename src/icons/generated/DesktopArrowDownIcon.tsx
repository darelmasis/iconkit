import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DesktopArrowDownIconLight as DesktopArrowDownIconLightClassic, DesktopArrowDownIconRegular as DesktopArrowDownIconRegularClassic, DesktopArrowDownIconSolid as DesktopArrowDownIconSolidClassic, DesktopArrowDownIconThin as DesktopArrowDownIconThinClassic } from "../static/classic/d.js";
import { DesktopArrowDownIconDefault as DesktopArrowDownIconDefaultDuotone, DesktopArrowDownIconLight as DesktopArrowDownIconLightDuotone, DesktopArrowDownIconRegular as DesktopArrowDownIconRegularDuotone, DesktopArrowDownIconThin as DesktopArrowDownIconThinDuotone } from "../static/duotone/d.js";
import { DesktopArrowDownIconLight as DesktopArrowDownIconLightSharp, DesktopArrowDownIconRegular as DesktopArrowDownIconRegularSharp, DesktopArrowDownIconSolid as DesktopArrowDownIconSolidSharp, DesktopArrowDownIconThin as DesktopArrowDownIconThinSharp } from "../static/sharp/d.js";
import { DesktopArrowDownIconLight as DesktopArrowDownIconLightSharpDuotone, DesktopArrowDownIconRegular as DesktopArrowDownIconRegularSharpDuotone, DesktopArrowDownIconSolid as DesktopArrowDownIconSolidSharpDuotone, DesktopArrowDownIconThin as DesktopArrowDownIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DesktopArrowDownIconLightClassic,
    "regular": DesktopArrowDownIconRegularClassic,
    "solid": DesktopArrowDownIconSolidClassic,
    "thin": DesktopArrowDownIconThinClassic,
  },
  "duotone": {
    "default": DesktopArrowDownIconDefaultDuotone,
    "light": DesktopArrowDownIconLightDuotone,
    "regular": DesktopArrowDownIconRegularDuotone,
    "thin": DesktopArrowDownIconThinDuotone,
  },
  "sharp": {
    "light": DesktopArrowDownIconLightSharp,
    "regular": DesktopArrowDownIconRegularSharp,
    "solid": DesktopArrowDownIconSolidSharp,
    "thin": DesktopArrowDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": DesktopArrowDownIconLightSharpDuotone,
    "regular": DesktopArrowDownIconRegularSharpDuotone,
    "solid": DesktopArrowDownIconSolidSharpDuotone,
    "thin": DesktopArrowDownIconThinSharpDuotone,
  },
};

export const DesktopArrowDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
