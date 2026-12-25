import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SdCardsIconLight as SdCardsIconLightClassic, SdCardsIconRegular as SdCardsIconRegularClassic, SdCardsIconSolid as SdCardsIconSolidClassic, SdCardsIconThin as SdCardsIconThinClassic } from "../static/classic/s.js";
import { SdCardsIconDefault as SdCardsIconDefaultDuotone, SdCardsIconLight as SdCardsIconLightDuotone, SdCardsIconRegular as SdCardsIconRegularDuotone, SdCardsIconThin as SdCardsIconThinDuotone } from "../static/duotone/s.js";
import { SdCardsIconLight as SdCardsIconLightSharp, SdCardsIconRegular as SdCardsIconRegularSharp, SdCardsIconSolid as SdCardsIconSolidSharp, SdCardsIconThin as SdCardsIconThinSharp } from "../static/sharp/s.js";
import { SdCardsIconLight as SdCardsIconLightSharpDuotone, SdCardsIconRegular as SdCardsIconRegularSharpDuotone, SdCardsIconSolid as SdCardsIconSolidSharpDuotone, SdCardsIconThin as SdCardsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SdCardsIconLightClassic,
    "regular": SdCardsIconRegularClassic,
    "solid": SdCardsIconSolidClassic,
    "thin": SdCardsIconThinClassic,
  },
  "duotone": {
    "default": SdCardsIconDefaultDuotone,
    "light": SdCardsIconLightDuotone,
    "regular": SdCardsIconRegularDuotone,
    "thin": SdCardsIconThinDuotone,
  },
  "sharp": {
    "light": SdCardsIconLightSharp,
    "regular": SdCardsIconRegularSharp,
    "solid": SdCardsIconSolidSharp,
    "thin": SdCardsIconThinSharp,
  },
  "sharp-duotone": {
    "light": SdCardsIconLightSharpDuotone,
    "regular": SdCardsIconRegularSharpDuotone,
    "solid": SdCardsIconSolidSharpDuotone,
    "thin": SdCardsIconThinSharpDuotone,
  },
};

export const SdCardsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
