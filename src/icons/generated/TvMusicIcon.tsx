import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TvMusicIconLight as TvMusicIconLightClassic, TvMusicIconRegular as TvMusicIconRegularClassic, TvMusicIconSolid as TvMusicIconSolidClassic, TvMusicIconThin as TvMusicIconThinClassic } from "../static/classic/t.js";
import { TvMusicIconDefault as TvMusicIconDefaultDuotone, TvMusicIconLight as TvMusicIconLightDuotone, TvMusicIconRegular as TvMusicIconRegularDuotone, TvMusicIconThin as TvMusicIconThinDuotone } from "../static/duotone/t.js";
import { TvMusicIconLight as TvMusicIconLightSharp, TvMusicIconRegular as TvMusicIconRegularSharp, TvMusicIconSolid as TvMusicIconSolidSharp, TvMusicIconThin as TvMusicIconThinSharp } from "../static/sharp/t.js";
import { TvMusicIconLight as TvMusicIconLightSharpDuotone, TvMusicIconRegular as TvMusicIconRegularSharpDuotone, TvMusicIconSolid as TvMusicIconSolidSharpDuotone, TvMusicIconThin as TvMusicIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TvMusicIconLightClassic,
    "regular": TvMusicIconRegularClassic,
    "solid": TvMusicIconSolidClassic,
    "thin": TvMusicIconThinClassic,
  },
  "duotone": {
    "default": TvMusicIconDefaultDuotone,
    "light": TvMusicIconLightDuotone,
    "regular": TvMusicIconRegularDuotone,
    "thin": TvMusicIconThinDuotone,
  },
  "sharp": {
    "light": TvMusicIconLightSharp,
    "regular": TvMusicIconRegularSharp,
    "solid": TvMusicIconSolidSharp,
    "thin": TvMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": TvMusicIconLightSharpDuotone,
    "regular": TvMusicIconRegularSharpDuotone,
    "solid": TvMusicIconSolidSharpDuotone,
    "thin": TvMusicIconThinSharpDuotone,
  },
};

export const TvMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
