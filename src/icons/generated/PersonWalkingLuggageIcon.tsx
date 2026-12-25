import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonWalkingLuggageIconLight as PersonWalkingLuggageIconLightClassic, PersonWalkingLuggageIconRegular as PersonWalkingLuggageIconRegularClassic, PersonWalkingLuggageIconSolid as PersonWalkingLuggageIconSolidClassic, PersonWalkingLuggageIconThin as PersonWalkingLuggageIconThinClassic } from "../static/classic/p.js";
import { PersonWalkingLuggageIconDefault as PersonWalkingLuggageIconDefaultDuotone, PersonWalkingLuggageIconLight as PersonWalkingLuggageIconLightDuotone, PersonWalkingLuggageIconRegular as PersonWalkingLuggageIconRegularDuotone, PersonWalkingLuggageIconThin as PersonWalkingLuggageIconThinDuotone } from "../static/duotone/p.js";
import { PersonWalkingLuggageIconLight as PersonWalkingLuggageIconLightSharp, PersonWalkingLuggageIconRegular as PersonWalkingLuggageIconRegularSharp, PersonWalkingLuggageIconSolid as PersonWalkingLuggageIconSolidSharp, PersonWalkingLuggageIconThin as PersonWalkingLuggageIconThinSharp } from "../static/sharp/p.js";
import { PersonWalkingLuggageIconLight as PersonWalkingLuggageIconLightSharpDuotone, PersonWalkingLuggageIconRegular as PersonWalkingLuggageIconRegularSharpDuotone, PersonWalkingLuggageIconSolid as PersonWalkingLuggageIconSolidSharpDuotone, PersonWalkingLuggageIconThin as PersonWalkingLuggageIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonWalkingLuggageIconLightClassic,
    "regular": PersonWalkingLuggageIconRegularClassic,
    "solid": PersonWalkingLuggageIconSolidClassic,
    "thin": PersonWalkingLuggageIconThinClassic,
  },
  "duotone": {
    "default": PersonWalkingLuggageIconDefaultDuotone,
    "light": PersonWalkingLuggageIconLightDuotone,
    "regular": PersonWalkingLuggageIconRegularDuotone,
    "thin": PersonWalkingLuggageIconThinDuotone,
  },
  "sharp": {
    "light": PersonWalkingLuggageIconLightSharp,
    "regular": PersonWalkingLuggageIconRegularSharp,
    "solid": PersonWalkingLuggageIconSolidSharp,
    "thin": PersonWalkingLuggageIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonWalkingLuggageIconLightSharpDuotone,
    "regular": PersonWalkingLuggageIconRegularSharpDuotone,
    "solid": PersonWalkingLuggageIconSolidSharpDuotone,
    "thin": PersonWalkingLuggageIconThinSharpDuotone,
  },
};

export const PersonWalkingLuggageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
