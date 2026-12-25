import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PokerChipIconLight as PokerChipIconLightClassic, PokerChipIconRegular as PokerChipIconRegularClassic, PokerChipIconSolid as PokerChipIconSolidClassic, PokerChipIconThin as PokerChipIconThinClassic } from "../static/classic/p.js";
import { PokerChipIconDefault as PokerChipIconDefaultDuotone, PokerChipIconLight as PokerChipIconLightDuotone, PokerChipIconRegular as PokerChipIconRegularDuotone, PokerChipIconThin as PokerChipIconThinDuotone } from "../static/duotone/p.js";
import { PokerChipIconLight as PokerChipIconLightSharp, PokerChipIconRegular as PokerChipIconRegularSharp, PokerChipIconSolid as PokerChipIconSolidSharp, PokerChipIconThin as PokerChipIconThinSharp } from "../static/sharp/p.js";
import { PokerChipIconLight as PokerChipIconLightSharpDuotone, PokerChipIconRegular as PokerChipIconRegularSharpDuotone, PokerChipIconSolid as PokerChipIconSolidSharpDuotone, PokerChipIconThin as PokerChipIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PokerChipIconLightClassic,
    "regular": PokerChipIconRegularClassic,
    "solid": PokerChipIconSolidClassic,
    "thin": PokerChipIconThinClassic,
  },
  "duotone": {
    "default": PokerChipIconDefaultDuotone,
    "light": PokerChipIconLightDuotone,
    "regular": PokerChipIconRegularDuotone,
    "thin": PokerChipIconThinDuotone,
  },
  "sharp": {
    "light": PokerChipIconLightSharp,
    "regular": PokerChipIconRegularSharp,
    "solid": PokerChipIconSolidSharp,
    "thin": PokerChipIconThinSharp,
  },
  "sharp-duotone": {
    "light": PokerChipIconLightSharpDuotone,
    "regular": PokerChipIconRegularSharpDuotone,
    "solid": PokerChipIconSolidSharpDuotone,
    "thin": PokerChipIconThinSharpDuotone,
  },
};

export const PokerChipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
