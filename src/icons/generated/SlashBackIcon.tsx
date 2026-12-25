import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SlashBackIconLight as SlashBackIconLightClassic, SlashBackIconRegular as SlashBackIconRegularClassic, SlashBackIconSolid as SlashBackIconSolidClassic, SlashBackIconThin as SlashBackIconThinClassic } from "../static/classic/s.js";
import { SlashBackIconLight as SlashBackIconLightDuotone, SlashBackIconRegular as SlashBackIconRegularDuotone, SlashBackIconThin as SlashBackIconThinDuotone } from "../static/duotone/s.js";
import { SlashBackIconLight as SlashBackIconLightSharp, SlashBackIconRegular as SlashBackIconRegularSharp, SlashBackIconSolid as SlashBackIconSolidSharp, SlashBackIconThin as SlashBackIconThinSharp } from "../static/sharp/s.js";
import { SlashBackIconLight as SlashBackIconLightSharpDuotone, SlashBackIconRegular as SlashBackIconRegularSharpDuotone, SlashBackIconThin as SlashBackIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SlashBackIconLightClassic,
    "regular": SlashBackIconRegularClassic,
    "solid": SlashBackIconSolidClassic,
    "thin": SlashBackIconThinClassic,
  },
  "duotone": {
    "light": SlashBackIconLightDuotone,
    "regular": SlashBackIconRegularDuotone,
    "thin": SlashBackIconThinDuotone,
  },
  "sharp": {
    "light": SlashBackIconLightSharp,
    "regular": SlashBackIconRegularSharp,
    "solid": SlashBackIconSolidSharp,
    "thin": SlashBackIconThinSharp,
  },
  "sharp-duotone": {
    "light": SlashBackIconLightSharpDuotone,
    "regular": SlashBackIconRegularSharpDuotone,
    "thin": SlashBackIconThinSharpDuotone,
  },
};

export const SlashBackIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
