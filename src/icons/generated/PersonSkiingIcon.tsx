import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonSkiingIconLight as PersonSkiingIconLightClassic, PersonSkiingIconRegular as PersonSkiingIconRegularClassic, PersonSkiingIconSolid as PersonSkiingIconSolidClassic, PersonSkiingIconThin as PersonSkiingIconThinClassic } from "../static/classic/p.js";
import { PersonSkiingIconDefault as PersonSkiingIconDefaultDuotone, PersonSkiingIconLight as PersonSkiingIconLightDuotone, PersonSkiingIconRegular as PersonSkiingIconRegularDuotone, PersonSkiingIconThin as PersonSkiingIconThinDuotone } from "../static/duotone/p.js";
import { PersonSkiingIconLight as PersonSkiingIconLightSharp, PersonSkiingIconRegular as PersonSkiingIconRegularSharp, PersonSkiingIconSolid as PersonSkiingIconSolidSharp, PersonSkiingIconThin as PersonSkiingIconThinSharp } from "../static/sharp/p.js";
import { PersonSkiingIconLight as PersonSkiingIconLightSharpDuotone, PersonSkiingIconRegular as PersonSkiingIconRegularSharpDuotone, PersonSkiingIconSolid as PersonSkiingIconSolidSharpDuotone, PersonSkiingIconThin as PersonSkiingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonSkiingIconLightClassic,
    "regular": PersonSkiingIconRegularClassic,
    "solid": PersonSkiingIconSolidClassic,
    "thin": PersonSkiingIconThinClassic,
  },
  "duotone": {
    "default": PersonSkiingIconDefaultDuotone,
    "light": PersonSkiingIconLightDuotone,
    "regular": PersonSkiingIconRegularDuotone,
    "thin": PersonSkiingIconThinDuotone,
  },
  "sharp": {
    "light": PersonSkiingIconLightSharp,
    "regular": PersonSkiingIconRegularSharp,
    "solid": PersonSkiingIconSolidSharp,
    "thin": PersonSkiingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonSkiingIconLightSharpDuotone,
    "regular": PersonSkiingIconRegularSharpDuotone,
    "solid": PersonSkiingIconSolidSharpDuotone,
    "thin": PersonSkiingIconThinSharpDuotone,
  },
};

export const PersonSkiingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
