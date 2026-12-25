import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SubtitlesIconLight as SubtitlesIconLightClassic, SubtitlesIconRegular as SubtitlesIconRegularClassic, SubtitlesIconSolid as SubtitlesIconSolidClassic, SubtitlesIconThin as SubtitlesIconThinClassic } from "../static/classic/s.js";
import { SubtitlesIconDefault as SubtitlesIconDefaultDuotone, SubtitlesIconLight as SubtitlesIconLightDuotone, SubtitlesIconRegular as SubtitlesIconRegularDuotone, SubtitlesIconThin as SubtitlesIconThinDuotone } from "../static/duotone/s.js";
import { SubtitlesIconLight as SubtitlesIconLightSharp, SubtitlesIconRegular as SubtitlesIconRegularSharp, SubtitlesIconSolid as SubtitlesIconSolidSharp, SubtitlesIconThin as SubtitlesIconThinSharp } from "../static/sharp/s.js";
import { SubtitlesIconLight as SubtitlesIconLightSharpDuotone, SubtitlesIconRegular as SubtitlesIconRegularSharpDuotone, SubtitlesIconSolid as SubtitlesIconSolidSharpDuotone, SubtitlesIconThin as SubtitlesIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SubtitlesIconLightClassic,
    "regular": SubtitlesIconRegularClassic,
    "solid": SubtitlesIconSolidClassic,
    "thin": SubtitlesIconThinClassic,
  },
  "duotone": {
    "default": SubtitlesIconDefaultDuotone,
    "light": SubtitlesIconLightDuotone,
    "regular": SubtitlesIconRegularDuotone,
    "thin": SubtitlesIconThinDuotone,
  },
  "sharp": {
    "light": SubtitlesIconLightSharp,
    "regular": SubtitlesIconRegularSharp,
    "solid": SubtitlesIconSolidSharp,
    "thin": SubtitlesIconThinSharp,
  },
  "sharp-duotone": {
    "light": SubtitlesIconLightSharpDuotone,
    "regular": SubtitlesIconRegularSharpDuotone,
    "solid": SubtitlesIconSolidSharpDuotone,
    "thin": SubtitlesIconThinSharpDuotone,
  },
};

export const SubtitlesIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
