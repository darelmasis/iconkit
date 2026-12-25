import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MusicAltSlashIconLight as MusicAltSlashIconLightClassic, MusicAltSlashIconRegular as MusicAltSlashIconRegularClassic, MusicAltSlashIconSolid as MusicAltSlashIconSolidClassic, MusicAltSlashIconThin as MusicAltSlashIconThinClassic } from "../static/classic/m.js";
import { MusicAltSlashIconDefault as MusicAltSlashIconDefaultDuotone, MusicAltSlashIconLight as MusicAltSlashIconLightDuotone, MusicAltSlashIconRegular as MusicAltSlashIconRegularDuotone, MusicAltSlashIconThin as MusicAltSlashIconThinDuotone } from "../static/duotone/m.js";
import { MusicAltSlashIconLight as MusicAltSlashIconLightSharp, MusicAltSlashIconRegular as MusicAltSlashIconRegularSharp, MusicAltSlashIconSolid as MusicAltSlashIconSolidSharp, MusicAltSlashIconThin as MusicAltSlashIconThinSharp } from "../static/sharp/m.js";
import { MusicAltSlashIconLight as MusicAltSlashIconLightSharpDuotone, MusicAltSlashIconRegular as MusicAltSlashIconRegularSharpDuotone, MusicAltSlashIconSolid as MusicAltSlashIconSolidSharpDuotone, MusicAltSlashIconThin as MusicAltSlashIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MusicAltSlashIconLightClassic,
    "regular": MusicAltSlashIconRegularClassic,
    "solid": MusicAltSlashIconSolidClassic,
    "thin": MusicAltSlashIconThinClassic,
  },
  "duotone": {
    "default": MusicAltSlashIconDefaultDuotone,
    "light": MusicAltSlashIconLightDuotone,
    "regular": MusicAltSlashIconRegularDuotone,
    "thin": MusicAltSlashIconThinDuotone,
  },
  "sharp": {
    "light": MusicAltSlashIconLightSharp,
    "regular": MusicAltSlashIconRegularSharp,
    "solid": MusicAltSlashIconSolidSharp,
    "thin": MusicAltSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": MusicAltSlashIconLightSharpDuotone,
    "regular": MusicAltSlashIconRegularSharpDuotone,
    "solid": MusicAltSlashIconSolidSharpDuotone,
    "thin": MusicAltSlashIconThinSharpDuotone,
  },
};

export const MusicAltSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
