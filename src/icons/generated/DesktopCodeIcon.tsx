import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { DesktopCodeIconLight as DesktopCodeIconLightClassic, DesktopCodeIconRegular as DesktopCodeIconRegularClassic, DesktopCodeIconSolid as DesktopCodeIconSolidClassic, DesktopCodeIconThin as DesktopCodeIconThinClassic } from "../static/classic/d.js";
import { DesktopCodeIconDefault as DesktopCodeIconDefaultDuotone, DesktopCodeIconLight as DesktopCodeIconLightDuotone, DesktopCodeIconRegular as DesktopCodeIconRegularDuotone, DesktopCodeIconThin as DesktopCodeIconThinDuotone } from "../static/duotone/d.js";
import { DesktopCodeIconLight as DesktopCodeIconLightSharp, DesktopCodeIconRegular as DesktopCodeIconRegularSharp, DesktopCodeIconSolid as DesktopCodeIconSolidSharp, DesktopCodeIconThin as DesktopCodeIconThinSharp } from "../static/sharp/d.js";
import { DesktopCodeIconLight as DesktopCodeIconLightSharpDuotone, DesktopCodeIconRegular as DesktopCodeIconRegularSharpDuotone, DesktopCodeIconSolid as DesktopCodeIconSolidSharpDuotone, DesktopCodeIconThin as DesktopCodeIconThinSharpDuotone } from "../static/sharp-duotone/d.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": DesktopCodeIconLightClassic,
    "regular": DesktopCodeIconRegularClassic,
    "solid": DesktopCodeIconSolidClassic,
    "thin": DesktopCodeIconThinClassic,
  },
  "duotone": {
    "default": DesktopCodeIconDefaultDuotone,
    "light": DesktopCodeIconLightDuotone,
    "regular": DesktopCodeIconRegularDuotone,
    "thin": DesktopCodeIconThinDuotone,
  },
  "sharp": {
    "light": DesktopCodeIconLightSharp,
    "regular": DesktopCodeIconRegularSharp,
    "solid": DesktopCodeIconSolidSharp,
    "thin": DesktopCodeIconThinSharp,
  },
  "sharp-duotone": {
    "light": DesktopCodeIconLightSharpDuotone,
    "regular": DesktopCodeIconRegularSharpDuotone,
    "solid": DesktopCodeIconSolidSharpDuotone,
    "thin": DesktopCodeIconThinSharpDuotone,
  },
};

export const DesktopCodeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
