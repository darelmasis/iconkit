import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneSlashIconLight as PlaneSlashIconLightClassic, PlaneSlashIconRegular as PlaneSlashIconRegularClassic, PlaneSlashIconSolid as PlaneSlashIconSolidClassic, PlaneSlashIconThin as PlaneSlashIconThinClassic } from "../static/classic/p.js";
import { PlaneSlashIconDefault as PlaneSlashIconDefaultDuotone, PlaneSlashIconLight as PlaneSlashIconLightDuotone, PlaneSlashIconRegular as PlaneSlashIconRegularDuotone, PlaneSlashIconThin as PlaneSlashIconThinDuotone } from "../static/duotone/p.js";
import { PlaneSlashIconLight as PlaneSlashIconLightSharp, PlaneSlashIconRegular as PlaneSlashIconRegularSharp, PlaneSlashIconSolid as PlaneSlashIconSolidSharp, PlaneSlashIconThin as PlaneSlashIconThinSharp } from "../static/sharp/p.js";
import { PlaneSlashIconLight as PlaneSlashIconLightSharpDuotone, PlaneSlashIconRegular as PlaneSlashIconRegularSharpDuotone, PlaneSlashIconSolid as PlaneSlashIconSolidSharpDuotone, PlaneSlashIconThin as PlaneSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneSlashIconLightClassic,
    "regular": PlaneSlashIconRegularClassic,
    "solid": PlaneSlashIconSolidClassic,
    "thin": PlaneSlashIconThinClassic,
  },
  "duotone": {
    "default": PlaneSlashIconDefaultDuotone,
    "light": PlaneSlashIconLightDuotone,
    "regular": PlaneSlashIconRegularDuotone,
    "thin": PlaneSlashIconThinDuotone,
  },
  "sharp": {
    "light": PlaneSlashIconLightSharp,
    "regular": PlaneSlashIconRegularSharp,
    "solid": PlaneSlashIconSolidSharp,
    "thin": PlaneSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneSlashIconLightSharpDuotone,
    "regular": PlaneSlashIconRegularSharpDuotone,
    "solid": PlaneSlashIconSolidSharpDuotone,
    "thin": PlaneSlashIconThinSharpDuotone,
  },
};

export const PlaneSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
