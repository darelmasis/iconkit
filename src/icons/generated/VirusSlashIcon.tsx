import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { VirusSlashIconLight as VirusSlashIconLightClassic, VirusSlashIconRegular as VirusSlashIconRegularClassic, VirusSlashIconSolid as VirusSlashIconSolidClassic, VirusSlashIconThin as VirusSlashIconThinClassic } from "../static/classic/v.js";
import { VirusSlashIconDefault as VirusSlashIconDefaultDuotone, VirusSlashIconLight as VirusSlashIconLightDuotone, VirusSlashIconRegular as VirusSlashIconRegularDuotone, VirusSlashIconThin as VirusSlashIconThinDuotone } from "../static/duotone/v.js";
import { VirusSlashIconLight as VirusSlashIconLightSharp, VirusSlashIconRegular as VirusSlashIconRegularSharp, VirusSlashIconSolid as VirusSlashIconSolidSharp, VirusSlashIconThin as VirusSlashIconThinSharp } from "../static/sharp/v.js";
import { VirusSlashIconLight as VirusSlashIconLightSharpDuotone, VirusSlashIconRegular as VirusSlashIconRegularSharpDuotone, VirusSlashIconSolid as VirusSlashIconSolidSharpDuotone, VirusSlashIconThin as VirusSlashIconThinSharpDuotone } from "../static/sharp-duotone/v.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": VirusSlashIconLightClassic,
    "regular": VirusSlashIconRegularClassic,
    "solid": VirusSlashIconSolidClassic,
    "thin": VirusSlashIconThinClassic,
  },
  "duotone": {
    "default": VirusSlashIconDefaultDuotone,
    "light": VirusSlashIconLightDuotone,
    "regular": VirusSlashIconRegularDuotone,
    "thin": VirusSlashIconThinDuotone,
  },
  "sharp": {
    "light": VirusSlashIconLightSharp,
    "regular": VirusSlashIconRegularSharp,
    "solid": VirusSlashIconSolidSharp,
    "thin": VirusSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": VirusSlashIconLightSharpDuotone,
    "regular": VirusSlashIconRegularSharpDuotone,
    "solid": VirusSlashIconSolidSharpDuotone,
    "thin": VirusSlashIconThinSharpDuotone,
  },
};

export const VirusSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
