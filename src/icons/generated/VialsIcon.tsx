import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VialsIconLight as VialsIconLightClassic, VialsIconRegular as VialsIconRegularClassic, VialsIconSolid as VialsIconSolidClassic, VialsIconThin as VialsIconThinClassic } from "../static/classic/v.js";
import { VialsIconDefault as VialsIconDefaultDuotone, VialsIconLight as VialsIconLightDuotone, VialsIconRegular as VialsIconRegularDuotone, VialsIconThin as VialsIconThinDuotone } from "../static/duotone/v.js";
import { VialsIconLight as VialsIconLightSharp, VialsIconRegular as VialsIconRegularSharp, VialsIconSolid as VialsIconSolidSharp, VialsIconThin as VialsIconThinSharp } from "../static/sharp/v.js";
import { VialsIconLight as VialsIconLightSharpDuotone, VialsIconRegular as VialsIconRegularSharpDuotone, VialsIconSolid as VialsIconSolidSharpDuotone, VialsIconThin as VialsIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VialsIconLightClassic,
    "regular": VialsIconRegularClassic,
    "solid": VialsIconSolidClassic,
    "thin": VialsIconThinClassic,
  },
  "duotone": {
    "default": VialsIconDefaultDuotone,
    "light": VialsIconLightDuotone,
    "regular": VialsIconRegularDuotone,
    "thin": VialsIconThinDuotone,
  },
  "sharp": {
    "light": VialsIconLightSharp,
    "regular": VialsIconRegularSharp,
    "solid": VialsIconSolidSharp,
    "thin": VialsIconThinSharp,
  },
  "sharp-duotone": {
    "light": VialsIconLightSharpDuotone,
    "regular": VialsIconRegularSharpDuotone,
    "solid": VialsIconSolidSharpDuotone,
    "thin": VialsIconThinSharpDuotone,
  },
};

export const VialsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
