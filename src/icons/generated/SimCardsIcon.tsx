import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SimCardsIconLight as SimCardsIconLightClassic, SimCardsIconRegular as SimCardsIconRegularClassic, SimCardsIconSolid as SimCardsIconSolidClassic, SimCardsIconThin as SimCardsIconThinClassic } from "../static/classic/s.js";
import { SimCardsIconDefault as SimCardsIconDefaultDuotone, SimCardsIconLight as SimCardsIconLightDuotone, SimCardsIconRegular as SimCardsIconRegularDuotone, SimCardsIconThin as SimCardsIconThinDuotone } from "../static/duotone/s.js";
import { SimCardsIconLight as SimCardsIconLightSharp, SimCardsIconRegular as SimCardsIconRegularSharp, SimCardsIconSolid as SimCardsIconSolidSharp, SimCardsIconThin as SimCardsIconThinSharp } from "../static/sharp/s.js";
import { SimCardsIconLight as SimCardsIconLightSharpDuotone, SimCardsIconRegular as SimCardsIconRegularSharpDuotone, SimCardsIconSolid as SimCardsIconSolidSharpDuotone, SimCardsIconThin as SimCardsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SimCardsIconLightClassic,
    "regular": SimCardsIconRegularClassic,
    "solid": SimCardsIconSolidClassic,
    "thin": SimCardsIconThinClassic,
  },
  "duotone": {
    "default": SimCardsIconDefaultDuotone,
    "light": SimCardsIconLightDuotone,
    "regular": SimCardsIconRegularDuotone,
    "thin": SimCardsIconThinDuotone,
  },
  "sharp": {
    "light": SimCardsIconLightSharp,
    "regular": SimCardsIconRegularSharp,
    "solid": SimCardsIconSolidSharp,
    "thin": SimCardsIconThinSharp,
  },
  "sharp-duotone": {
    "light": SimCardsIconLightSharpDuotone,
    "regular": SimCardsIconRegularSharpDuotone,
    "solid": SimCardsIconSolidSharpDuotone,
    "thin": SimCardsIconThinSharpDuotone,
  },
};

export const SimCardsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
