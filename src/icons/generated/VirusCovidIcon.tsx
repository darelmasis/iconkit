import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VirusCovidIconLight as VirusCovidIconLightClassic, VirusCovidIconRegular as VirusCovidIconRegularClassic, VirusCovidIconSolid as VirusCovidIconSolidClassic, VirusCovidIconThin as VirusCovidIconThinClassic } from "../static/classic/v.js";
import { VirusCovidIconDefault as VirusCovidIconDefaultDuotone, VirusCovidIconLight as VirusCovidIconLightDuotone, VirusCovidIconRegular as VirusCovidIconRegularDuotone, VirusCovidIconThin as VirusCovidIconThinDuotone } from "../static/duotone/v.js";
import { VirusCovidIconLight as VirusCovidIconLightSharp, VirusCovidIconRegular as VirusCovidIconRegularSharp, VirusCovidIconSolid as VirusCovidIconSolidSharp, VirusCovidIconThin as VirusCovidIconThinSharp } from "../static/sharp/v.js";
import { VirusCovidIconLight as VirusCovidIconLightSharpDuotone, VirusCovidIconRegular as VirusCovidIconRegularSharpDuotone, VirusCovidIconSolid as VirusCovidIconSolidSharpDuotone, VirusCovidIconThin as VirusCovidIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VirusCovidIconLightClassic,
    "regular": VirusCovidIconRegularClassic,
    "solid": VirusCovidIconSolidClassic,
    "thin": VirusCovidIconThinClassic,
  },
  "duotone": {
    "default": VirusCovidIconDefaultDuotone,
    "light": VirusCovidIconLightDuotone,
    "regular": VirusCovidIconRegularDuotone,
    "thin": VirusCovidIconThinDuotone,
  },
  "sharp": {
    "light": VirusCovidIconLightSharp,
    "regular": VirusCovidIconRegularSharp,
    "solid": VirusCovidIconSolidSharp,
    "thin": VirusCovidIconThinSharp,
  },
  "sharp-duotone": {
    "light": VirusCovidIconLightSharpDuotone,
    "regular": VirusCovidIconRegularSharpDuotone,
    "solid": VirusCovidIconSolidSharpDuotone,
    "thin": VirusCovidIconThinSharpDuotone,
  },
};

export const VirusCovidIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
