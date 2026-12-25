import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SlashForwardIconLight as SlashForwardIconLightClassic, SlashForwardIconRegular as SlashForwardIconRegularClassic, SlashForwardIconSolid as SlashForwardIconSolidClassic, SlashForwardIconThin as SlashForwardIconThinClassic } from "../static/classic/s.js";
import { SlashForwardIconLight as SlashForwardIconLightDuotone, SlashForwardIconRegular as SlashForwardIconRegularDuotone, SlashForwardIconThin as SlashForwardIconThinDuotone } from "../static/duotone/s.js";
import { SlashForwardIconLight as SlashForwardIconLightSharp, SlashForwardIconRegular as SlashForwardIconRegularSharp, SlashForwardIconSolid as SlashForwardIconSolidSharp, SlashForwardIconThin as SlashForwardIconThinSharp } from "../static/sharp/s.js";
import { SlashForwardIconLight as SlashForwardIconLightSharpDuotone, SlashForwardIconRegular as SlashForwardIconRegularSharpDuotone, SlashForwardIconThin as SlashForwardIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SlashForwardIconLightClassic,
    "regular": SlashForwardIconRegularClassic,
    "solid": SlashForwardIconSolidClassic,
    "thin": SlashForwardIconThinClassic,
  },
  "duotone": {
    "light": SlashForwardIconLightDuotone,
    "regular": SlashForwardIconRegularDuotone,
    "thin": SlashForwardIconThinDuotone,
  },
  "sharp": {
    "light": SlashForwardIconLightSharp,
    "regular": SlashForwardIconRegularSharp,
    "solid": SlashForwardIconSolidSharp,
    "thin": SlashForwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": SlashForwardIconLightSharpDuotone,
    "regular": SlashForwardIconRegularSharpDuotone,
    "thin": SlashForwardIconThinSharpDuotone,
  },
};

export const SlashForwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
