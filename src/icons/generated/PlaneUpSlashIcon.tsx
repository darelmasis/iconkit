import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PlaneUpSlashIconLight as PlaneUpSlashIconLightClassic, PlaneUpSlashIconRegular as PlaneUpSlashIconRegularClassic, PlaneUpSlashIconSolid as PlaneUpSlashIconSolidClassic, PlaneUpSlashIconThin as PlaneUpSlashIconThinClassic } from "../static/classic/p.js";
import { PlaneUpSlashIconDefault as PlaneUpSlashIconDefaultDuotone, PlaneUpSlashIconLight as PlaneUpSlashIconLightDuotone, PlaneUpSlashIconRegular as PlaneUpSlashIconRegularDuotone, PlaneUpSlashIconThin as PlaneUpSlashIconThinDuotone } from "../static/duotone/p.js";
import { PlaneUpSlashIconLight as PlaneUpSlashIconLightSharp, PlaneUpSlashIconRegular as PlaneUpSlashIconRegularSharp, PlaneUpSlashIconSolid as PlaneUpSlashIconSolidSharp, PlaneUpSlashIconThin as PlaneUpSlashIconThinSharp } from "../static/sharp/p.js";
import { PlaneUpSlashIconLight as PlaneUpSlashIconLightSharpDuotone, PlaneUpSlashIconRegular as PlaneUpSlashIconRegularSharpDuotone, PlaneUpSlashIconSolid as PlaneUpSlashIconSolidSharpDuotone, PlaneUpSlashIconThin as PlaneUpSlashIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PlaneUpSlashIconLightClassic,
    "regular": PlaneUpSlashIconRegularClassic,
    "solid": PlaneUpSlashIconSolidClassic,
    "thin": PlaneUpSlashIconThinClassic,
  },
  "duotone": {
    "default": PlaneUpSlashIconDefaultDuotone,
    "light": PlaneUpSlashIconLightDuotone,
    "regular": PlaneUpSlashIconRegularDuotone,
    "thin": PlaneUpSlashIconThinDuotone,
  },
  "sharp": {
    "light": PlaneUpSlashIconLightSharp,
    "regular": PlaneUpSlashIconRegularSharp,
    "solid": PlaneUpSlashIconSolidSharp,
    "thin": PlaneUpSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": PlaneUpSlashIconLightSharpDuotone,
    "regular": PlaneUpSlashIconRegularSharpDuotone,
    "solid": PlaneUpSlashIconSolidSharpDuotone,
    "thin": PlaneUpSlashIconThinSharpDuotone,
  },
};

export const PlaneUpSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
