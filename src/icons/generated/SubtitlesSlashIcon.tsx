import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SubtitlesSlashIconLight as SubtitlesSlashIconLightClassic, SubtitlesSlashIconRegular as SubtitlesSlashIconRegularClassic, SubtitlesSlashIconSolid as SubtitlesSlashIconSolidClassic, SubtitlesSlashIconThin as SubtitlesSlashIconThinClassic } from "../static/classic/s.js";
import { SubtitlesSlashIconDefault as SubtitlesSlashIconDefaultDuotone, SubtitlesSlashIconLight as SubtitlesSlashIconLightDuotone, SubtitlesSlashIconRegular as SubtitlesSlashIconRegularDuotone, SubtitlesSlashIconThin as SubtitlesSlashIconThinDuotone } from "../static/duotone/s.js";
import { SubtitlesSlashIconLight as SubtitlesSlashIconLightSharp, SubtitlesSlashIconRegular as SubtitlesSlashIconRegularSharp, SubtitlesSlashIconSolid as SubtitlesSlashIconSolidSharp, SubtitlesSlashIconThin as SubtitlesSlashIconThinSharp } from "../static/sharp/s.js";
import { SubtitlesSlashIconLight as SubtitlesSlashIconLightSharpDuotone, SubtitlesSlashIconRegular as SubtitlesSlashIconRegularSharpDuotone, SubtitlesSlashIconSolid as SubtitlesSlashIconSolidSharpDuotone, SubtitlesSlashIconThin as SubtitlesSlashIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SubtitlesSlashIconLightClassic,
    "regular": SubtitlesSlashIconRegularClassic,
    "solid": SubtitlesSlashIconSolidClassic,
    "thin": SubtitlesSlashIconThinClassic,
  },
  "duotone": {
    "default": SubtitlesSlashIconDefaultDuotone,
    "light": SubtitlesSlashIconLightDuotone,
    "regular": SubtitlesSlashIconRegularDuotone,
    "thin": SubtitlesSlashIconThinDuotone,
  },
  "sharp": {
    "light": SubtitlesSlashIconLightSharp,
    "regular": SubtitlesSlashIconRegularSharp,
    "solid": SubtitlesSlashIconSolidSharp,
    "thin": SubtitlesSlashIconThinSharp,
  },
  "sharp-duotone": {
    "light": SubtitlesSlashIconLightSharpDuotone,
    "regular": SubtitlesSlashIconRegularSharpDuotone,
    "solid": SubtitlesSlashIconSolidSharpDuotone,
    "thin": SubtitlesSlashIconThinSharpDuotone,
  },
};

export const SubtitlesSlashIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
