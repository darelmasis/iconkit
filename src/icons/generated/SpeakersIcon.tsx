import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SpeakersIconLight as SpeakersIconLightClassic, SpeakersIconRegular as SpeakersIconRegularClassic, SpeakersIconSolid as SpeakersIconSolidClassic, SpeakersIconThin as SpeakersIconThinClassic } from "../static/classic/s.js";
import { SpeakersIconDefault as SpeakersIconDefaultDuotone, SpeakersIconLight as SpeakersIconLightDuotone, SpeakersIconRegular as SpeakersIconRegularDuotone, SpeakersIconThin as SpeakersIconThinDuotone } from "../static/duotone/s.js";
import { SpeakersIconLight as SpeakersIconLightSharp, SpeakersIconRegular as SpeakersIconRegularSharp, SpeakersIconSolid as SpeakersIconSolidSharp, SpeakersIconThin as SpeakersIconThinSharp } from "../static/sharp/s.js";
import { SpeakersIconLight as SpeakersIconLightSharpDuotone, SpeakersIconRegular as SpeakersIconRegularSharpDuotone, SpeakersIconSolid as SpeakersIconSolidSharpDuotone, SpeakersIconThin as SpeakersIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SpeakersIconLightClassic,
    "regular": SpeakersIconRegularClassic,
    "solid": SpeakersIconSolidClassic,
    "thin": SpeakersIconThinClassic,
  },
  "duotone": {
    "default": SpeakersIconDefaultDuotone,
    "light": SpeakersIconLightDuotone,
    "regular": SpeakersIconRegularDuotone,
    "thin": SpeakersIconThinDuotone,
  },
  "sharp": {
    "light": SpeakersIconLightSharp,
    "regular": SpeakersIconRegularSharp,
    "solid": SpeakersIconSolidSharp,
    "thin": SpeakersIconThinSharp,
  },
  "sharp-duotone": {
    "light": SpeakersIconLightSharpDuotone,
    "regular": SpeakersIconRegularSharpDuotone,
    "solid": SpeakersIconSolidSharpDuotone,
    "thin": SpeakersIconThinSharpDuotone,
  },
};

export const SpeakersIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
