import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VirusCovidSlashIconLight as VirusCovidSlashIconLightClassic, VirusCovidSlashIconRegular as VirusCovidSlashIconRegularClassic, VirusCovidSlashIconSolid as VirusCovidSlashIconSolidClassic, VirusCovidSlashIconThin as VirusCovidSlashIconThinClassic } from "../static/classic/v.js";
import { VirusCovidSlashIconDefault as VirusCovidSlashIconDefaultDuotone, VirusCovidSlashIconLight as VirusCovidSlashIconLightDuotone, VirusCovidSlashIconRegular as VirusCovidSlashIconRegularDuotone, VirusCovidSlashIconThin as VirusCovidSlashIconThinDuotone } from "../static/duotone/v.js";
import { VirusCovidSlashIconLight as VirusCovidSlashIconLightSharp, VirusCovidSlashIconRegular as VirusCovidSlashIconRegularSharp, VirusCovidSlashIconSolid as VirusCovidSlashIconSolidSharp, VirusCovidSlashIconThin as VirusCovidSlashIconThinSharp } from "../static/sharp/v.js";
import { VirusCovidSlashIconLight as VirusCovidSlashIconLightSharpDuotone, VirusCovidSlashIconRegular as VirusCovidSlashIconRegularSharpDuotone, VirusCovidSlashIconSolid as VirusCovidSlashIconSolidSharpDuotone, VirusCovidSlashIconThin as VirusCovidSlashIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VirusCovidSlashIconLightClassic,
    "regular": VirusCovidSlashIconRegularClassic,
    "solid": VirusCovidSlashIconSolidClassic,
    "thin": VirusCovidSlashIconThinClassic,
  },
  "duotone": {
    "default": VirusCovidSlashIconDefaultDuotone,
    "light": VirusCovidSlashIconLightDuotone,
    "regular": VirusCovidSlashIconRegularDuotone,
    "thin": VirusCovidSlashIconThinDuotone,
  },
  "sharp": {
    "light": VirusCovidSlashIconLightSharp,
    "regular": VirusCovidSlashIconRegularSharp,
    "solid": VirusCovidSlashIconSolidSharp,
    "thin": VirusCovidSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": VirusCovidSlashIconLightSharpDuotone,
    "regular": VirusCovidSlashIconRegularSharpDuotone,
    "solid": VirusCovidSlashIconSolidSharpDuotone,
    "thin": VirusCovidSlashIconThinSharpDuotone,
  },
};

export const VirusCovidSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
