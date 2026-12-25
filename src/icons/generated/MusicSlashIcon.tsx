import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MusicSlashIconLight as MusicSlashIconLightClassic, MusicSlashIconRegular as MusicSlashIconRegularClassic, MusicSlashIconSolid as MusicSlashIconSolidClassic, MusicSlashIconThin as MusicSlashIconThinClassic } from "../static/classic/m.js";
import { MusicSlashIconDefault as MusicSlashIconDefaultDuotone, MusicSlashIconLight as MusicSlashIconLightDuotone, MusicSlashIconRegular as MusicSlashIconRegularDuotone, MusicSlashIconThin as MusicSlashIconThinDuotone } from "../static/duotone/m.js";
import { MusicSlashIconLight as MusicSlashIconLightSharp, MusicSlashIconRegular as MusicSlashIconRegularSharp, MusicSlashIconSolid as MusicSlashIconSolidSharp, MusicSlashIconThin as MusicSlashIconThinSharp } from "../static/sharp/m.js";
import { MusicSlashIconLight as MusicSlashIconLightSharpDuotone, MusicSlashIconRegular as MusicSlashIconRegularSharpDuotone, MusicSlashIconSolid as MusicSlashIconSolidSharpDuotone, MusicSlashIconThin as MusicSlashIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MusicSlashIconLightClassic,
    "regular": MusicSlashIconRegularClassic,
    "solid": MusicSlashIconSolidClassic,
    "thin": MusicSlashIconThinClassic,
  },
  "duotone": {
    "default": MusicSlashIconDefaultDuotone,
    "light": MusicSlashIconLightDuotone,
    "regular": MusicSlashIconRegularDuotone,
    "thin": MusicSlashIconThinDuotone,
  },
  "sharp": {
    "light": MusicSlashIconLightSharp,
    "regular": MusicSlashIconRegularSharp,
    "solid": MusicSlashIconSolidSharp,
    "thin": MusicSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": MusicSlashIconLightSharpDuotone,
    "regular": MusicSlashIconRegularSharpDuotone,
    "solid": MusicSlashIconSolidSharpDuotone,
    "thin": MusicSlashIconThinSharpDuotone,
  },
};

export const MusicSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
