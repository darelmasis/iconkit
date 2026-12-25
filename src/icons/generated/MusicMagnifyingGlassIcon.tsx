import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MusicMagnifyingGlassIconLight as MusicMagnifyingGlassIconLightClassic, MusicMagnifyingGlassIconRegular as MusicMagnifyingGlassIconRegularClassic, MusicMagnifyingGlassIconSolid as MusicMagnifyingGlassIconSolidClassic, MusicMagnifyingGlassIconThin as MusicMagnifyingGlassIconThinClassic } from "../static/classic/m.js";
import { MusicMagnifyingGlassIconDefault as MusicMagnifyingGlassIconDefaultDuotone, MusicMagnifyingGlassIconLight as MusicMagnifyingGlassIconLightDuotone, MusicMagnifyingGlassIconRegular as MusicMagnifyingGlassIconRegularDuotone, MusicMagnifyingGlassIconThin as MusicMagnifyingGlassIconThinDuotone } from "../static/duotone/m.js";
import { MusicMagnifyingGlassIconLight as MusicMagnifyingGlassIconLightSharp, MusicMagnifyingGlassIconRegular as MusicMagnifyingGlassIconRegularSharp, MusicMagnifyingGlassIconSolid as MusicMagnifyingGlassIconSolidSharp, MusicMagnifyingGlassIconThin as MusicMagnifyingGlassIconThinSharp } from "../static/sharp/m.js";
import { MusicMagnifyingGlassIconLight as MusicMagnifyingGlassIconLightSharpDuotone, MusicMagnifyingGlassIconRegular as MusicMagnifyingGlassIconRegularSharpDuotone, MusicMagnifyingGlassIconSolid as MusicMagnifyingGlassIconSolidSharpDuotone, MusicMagnifyingGlassIconThin as MusicMagnifyingGlassIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MusicMagnifyingGlassIconLightClassic,
    "regular": MusicMagnifyingGlassIconRegularClassic,
    "solid": MusicMagnifyingGlassIconSolidClassic,
    "thin": MusicMagnifyingGlassIconThinClassic,
  },
  "duotone": {
    "default": MusicMagnifyingGlassIconDefaultDuotone,
    "light": MusicMagnifyingGlassIconLightDuotone,
    "regular": MusicMagnifyingGlassIconRegularDuotone,
    "thin": MusicMagnifyingGlassIconThinDuotone,
  },
  "sharp": {
    "light": MusicMagnifyingGlassIconLightSharp,
    "regular": MusicMagnifyingGlassIconRegularSharp,
    "solid": MusicMagnifyingGlassIconSolidSharp,
    "thin": MusicMagnifyingGlassIconThinSharp,
  },
  "sharp-duotone": {
    "light": MusicMagnifyingGlassIconLightSharpDuotone,
    "regular": MusicMagnifyingGlassIconRegularSharpDuotone,
    "solid": MusicMagnifyingGlassIconSolidSharpDuotone,
    "thin": MusicMagnifyingGlassIconThinSharpDuotone,
  },
};

export const MusicMagnifyingGlassIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
