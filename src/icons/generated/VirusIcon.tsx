import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VirusIconLight as VirusIconLightClassic, VirusIconRegular as VirusIconRegularClassic, VirusIconSolid as VirusIconSolidClassic, VirusIconThin as VirusIconThinClassic } from "../static/classic/v.js";
import { VirusIconDefault as VirusIconDefaultDuotone, VirusIconLight as VirusIconLightDuotone, VirusIconRegular as VirusIconRegularDuotone, VirusIconThin as VirusIconThinDuotone } from "../static/duotone/v.js";
import { VirusIconLight as VirusIconLightSharp, VirusIconRegular as VirusIconRegularSharp, VirusIconSolid as VirusIconSolidSharp, VirusIconThin as VirusIconThinSharp } from "../static/sharp/v.js";
import { VirusIconLight as VirusIconLightSharpDuotone, VirusIconRegular as VirusIconRegularSharpDuotone, VirusIconSolid as VirusIconSolidSharpDuotone, VirusIconThin as VirusIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VirusIconLightClassic,
    "regular": VirusIconRegularClassic,
    "solid": VirusIconSolidClassic,
    "thin": VirusIconThinClassic,
  },
  "duotone": {
    "default": VirusIconDefaultDuotone,
    "light": VirusIconLightDuotone,
    "regular": VirusIconRegularDuotone,
    "thin": VirusIconThinDuotone,
  },
  "sharp": {
    "light": VirusIconLightSharp,
    "regular": VirusIconRegularSharp,
    "solid": VirusIconSolidSharp,
    "thin": VirusIconThinSharp,
  },
  "sharp-duotone": {
    "light": VirusIconLightSharpDuotone,
    "regular": VirusIconRegularSharpDuotone,
    "solid": VirusIconSolidSharpDuotone,
    "thin": VirusIconThinSharpDuotone,
  },
};

export const VirusIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
