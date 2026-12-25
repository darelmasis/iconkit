import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ViharaIconLight as ViharaIconLightClassic, ViharaIconRegular as ViharaIconRegularClassic, ViharaIconSolid as ViharaIconSolidClassic, ViharaIconThin as ViharaIconThinClassic } from "../static/classic/v.js";
import { ViharaIconDefault as ViharaIconDefaultDuotone, ViharaIconLight as ViharaIconLightDuotone, ViharaIconRegular as ViharaIconRegularDuotone, ViharaIconThin as ViharaIconThinDuotone } from "../static/duotone/v.js";
import { ViharaIconLight as ViharaIconLightSharp, ViharaIconRegular as ViharaIconRegularSharp, ViharaIconSolid as ViharaIconSolidSharp, ViharaIconThin as ViharaIconThinSharp } from "../static/sharp/v.js";
import { ViharaIconLight as ViharaIconLightSharpDuotone, ViharaIconRegular as ViharaIconRegularSharpDuotone, ViharaIconSolid as ViharaIconSolidSharpDuotone, ViharaIconThin as ViharaIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ViharaIconLightClassic,
    "regular": ViharaIconRegularClassic,
    "solid": ViharaIconSolidClassic,
    "thin": ViharaIconThinClassic,
  },
  "duotone": {
    "default": ViharaIconDefaultDuotone,
    "light": ViharaIconLightDuotone,
    "regular": ViharaIconRegularDuotone,
    "thin": ViharaIconThinDuotone,
  },
  "sharp": {
    "light": ViharaIconLightSharp,
    "regular": ViharaIconRegularSharp,
    "solid": ViharaIconSolidSharp,
    "thin": ViharaIconThinSharp,
  },
  "sharp-duotone": {
    "light": ViharaIconLightSharpDuotone,
    "regular": ViharaIconRegularSharpDuotone,
    "solid": ViharaIconSolidSharpDuotone,
    "thin": ViharaIconThinSharpDuotone,
  },
};

export const ViharaIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
