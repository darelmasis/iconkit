import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonMilitaryPointingIconLight as PersonMilitaryPointingIconLightClassic, PersonMilitaryPointingIconRegular as PersonMilitaryPointingIconRegularClassic, PersonMilitaryPointingIconSolid as PersonMilitaryPointingIconSolidClassic, PersonMilitaryPointingIconThin as PersonMilitaryPointingIconThinClassic } from "../static/classic/p.js";
import { PersonMilitaryPointingIconDefault as PersonMilitaryPointingIconDefaultDuotone, PersonMilitaryPointingIconLight as PersonMilitaryPointingIconLightDuotone, PersonMilitaryPointingIconRegular as PersonMilitaryPointingIconRegularDuotone, PersonMilitaryPointingIconThin as PersonMilitaryPointingIconThinDuotone } from "../static/duotone/p.js";
import { PersonMilitaryPointingIconLight as PersonMilitaryPointingIconLightSharp, PersonMilitaryPointingIconRegular as PersonMilitaryPointingIconRegularSharp, PersonMilitaryPointingIconSolid as PersonMilitaryPointingIconSolidSharp, PersonMilitaryPointingIconThin as PersonMilitaryPointingIconThinSharp } from "../static/sharp/p.js";
import { PersonMilitaryPointingIconLight as PersonMilitaryPointingIconLightSharpDuotone, PersonMilitaryPointingIconRegular as PersonMilitaryPointingIconRegularSharpDuotone, PersonMilitaryPointingIconSolid as PersonMilitaryPointingIconSolidSharpDuotone, PersonMilitaryPointingIconThin as PersonMilitaryPointingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonMilitaryPointingIconLightClassic,
    "regular": PersonMilitaryPointingIconRegularClassic,
    "solid": PersonMilitaryPointingIconSolidClassic,
    "thin": PersonMilitaryPointingIconThinClassic,
  },
  "duotone": {
    "default": PersonMilitaryPointingIconDefaultDuotone,
    "light": PersonMilitaryPointingIconLightDuotone,
    "regular": PersonMilitaryPointingIconRegularDuotone,
    "thin": PersonMilitaryPointingIconThinDuotone,
  },
  "sharp": {
    "light": PersonMilitaryPointingIconLightSharp,
    "regular": PersonMilitaryPointingIconRegularSharp,
    "solid": PersonMilitaryPointingIconSolidSharp,
    "thin": PersonMilitaryPointingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonMilitaryPointingIconLightSharpDuotone,
    "regular": PersonMilitaryPointingIconRegularSharpDuotone,
    "solid": PersonMilitaryPointingIconSolidSharpDuotone,
    "thin": PersonMilitaryPointingIconThinSharpDuotone,
  },
};

export const PersonMilitaryPointingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
