import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MusicAltIconLight as MusicAltIconLightClassic, MusicAltIconRegular as MusicAltIconRegularClassic, MusicAltIconSolid as MusicAltIconSolidClassic, MusicAltIconThin as MusicAltIconThinClassic } from "../static/classic/m.js";
import { MusicAltIconDefault as MusicAltIconDefaultDuotone, MusicAltIconLight as MusicAltIconLightDuotone, MusicAltIconRegular as MusicAltIconRegularDuotone, MusicAltIconThin as MusicAltIconThinDuotone } from "../static/duotone/m.js";
import { MusicAltIconLight as MusicAltIconLightSharp, MusicAltIconRegular as MusicAltIconRegularSharp, MusicAltIconSolid as MusicAltIconSolidSharp, MusicAltIconThin as MusicAltIconThinSharp } from "../static/sharp/m.js";
import { MusicAltIconLight as MusicAltIconLightSharpDuotone, MusicAltIconRegular as MusicAltIconRegularSharpDuotone, MusicAltIconSolid as MusicAltIconSolidSharpDuotone, MusicAltIconThin as MusicAltIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MusicAltIconLightClassic,
    "regular": MusicAltIconRegularClassic,
    "solid": MusicAltIconSolidClassic,
    "thin": MusicAltIconThinClassic,
  },
  "duotone": {
    "default": MusicAltIconDefaultDuotone,
    "light": MusicAltIconLightDuotone,
    "regular": MusicAltIconRegularDuotone,
    "thin": MusicAltIconThinDuotone,
  },
  "sharp": {
    "light": MusicAltIconLightSharp,
    "regular": MusicAltIconRegularSharp,
    "solid": MusicAltIconSolidSharp,
    "thin": MusicAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": MusicAltIconLightSharpDuotone,
    "regular": MusicAltIconRegularSharpDuotone,
    "solid": MusicAltIconSolidSharpDuotone,
    "thin": MusicAltIconThinSharpDuotone,
  },
};

export const MusicAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
