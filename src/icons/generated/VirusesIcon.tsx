import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VirusesIconLight as VirusesIconLightClassic, VirusesIconRegular as VirusesIconRegularClassic, VirusesIconSolid as VirusesIconSolidClassic, VirusesIconThin as VirusesIconThinClassic } from "../static/classic/v.js";
import { VirusesIconDefault as VirusesIconDefaultDuotone, VirusesIconLight as VirusesIconLightDuotone, VirusesIconRegular as VirusesIconRegularDuotone, VirusesIconThin as VirusesIconThinDuotone } from "../static/duotone/v.js";
import { VirusesIconLight as VirusesIconLightSharp, VirusesIconRegular as VirusesIconRegularSharp, VirusesIconSolid as VirusesIconSolidSharp, VirusesIconThin as VirusesIconThinSharp } from "../static/sharp/v.js";
import { VirusesIconLight as VirusesIconLightSharpDuotone, VirusesIconRegular as VirusesIconRegularSharpDuotone, VirusesIconSolid as VirusesIconSolidSharpDuotone, VirusesIconThin as VirusesIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VirusesIconLightClassic,
    "regular": VirusesIconRegularClassic,
    "solid": VirusesIconSolidClassic,
    "thin": VirusesIconThinClassic,
  },
  "duotone": {
    "default": VirusesIconDefaultDuotone,
    "light": VirusesIconLightDuotone,
    "regular": VirusesIconRegularDuotone,
    "thin": VirusesIconThinDuotone,
  },
  "sharp": {
    "light": VirusesIconLightSharp,
    "regular": VirusesIconRegularSharp,
    "solid": VirusesIconSolidSharp,
    "thin": VirusesIconThinSharp,
  },
  "sharp-duotone": {
    "light": VirusesIconLightSharpDuotone,
    "regular": VirusesIconRegularSharpDuotone,
    "solid": VirusesIconSolidSharpDuotone,
    "thin": VirusesIconThinSharpDuotone,
  },
};

export const VirusesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
