import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CloudMusicIconLight as CloudMusicIconLightClassic, CloudMusicIconRegular as CloudMusicIconRegularClassic, CloudMusicIconSolid as CloudMusicIconSolidClassic, CloudMusicIconThin as CloudMusicIconThinClassic } from "../static/classic/c.js";
import { CloudMusicIconDefault as CloudMusicIconDefaultDuotone, CloudMusicIconLight as CloudMusicIconLightDuotone, CloudMusicIconRegular as CloudMusicIconRegularDuotone, CloudMusicIconThin as CloudMusicIconThinDuotone } from "../static/duotone/c.js";
import { CloudMusicIconLight as CloudMusicIconLightSharp, CloudMusicIconRegular as CloudMusicIconRegularSharp, CloudMusicIconSolid as CloudMusicIconSolidSharp, CloudMusicIconThin as CloudMusicIconThinSharp } from "../static/sharp/c.js";
import { CloudMusicIconLight as CloudMusicIconLightSharpDuotone, CloudMusicIconRegular as CloudMusicIconRegularSharpDuotone, CloudMusicIconSolid as CloudMusicIconSolidSharpDuotone, CloudMusicIconThin as CloudMusicIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CloudMusicIconLightClassic,
    "regular": CloudMusicIconRegularClassic,
    "solid": CloudMusicIconSolidClassic,
    "thin": CloudMusicIconThinClassic,
  },
  "duotone": {
    "default": CloudMusicIconDefaultDuotone,
    "light": CloudMusicIconLightDuotone,
    "regular": CloudMusicIconRegularDuotone,
    "thin": CloudMusicIconThinDuotone,
  },
  "sharp": {
    "light": CloudMusicIconLightSharp,
    "regular": CloudMusicIconRegularSharp,
    "solid": CloudMusicIconSolidSharp,
    "thin": CloudMusicIconThinSharp,
  },
  "sharp-duotone": {
    "light": CloudMusicIconLightSharpDuotone,
    "regular": CloudMusicIconRegularSharpDuotone,
    "solid": CloudMusicIconSolidSharpDuotone,
    "thin": CloudMusicIconThinSharpDuotone,
  },
};

export const CloudMusicIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
