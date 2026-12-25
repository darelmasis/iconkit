import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonMilitaryRifleIconLight as PersonMilitaryRifleIconLightClassic, PersonMilitaryRifleIconRegular as PersonMilitaryRifleIconRegularClassic, PersonMilitaryRifleIconSolid as PersonMilitaryRifleIconSolidClassic, PersonMilitaryRifleIconThin as PersonMilitaryRifleIconThinClassic } from "../static/classic/p.js";
import { PersonMilitaryRifleIconDefault as PersonMilitaryRifleIconDefaultDuotone, PersonMilitaryRifleIconLight as PersonMilitaryRifleIconLightDuotone, PersonMilitaryRifleIconRegular as PersonMilitaryRifleIconRegularDuotone, PersonMilitaryRifleIconThin as PersonMilitaryRifleIconThinDuotone } from "../static/duotone/p.js";
import { PersonMilitaryRifleIconLight as PersonMilitaryRifleIconLightSharp, PersonMilitaryRifleIconRegular as PersonMilitaryRifleIconRegularSharp, PersonMilitaryRifleIconSolid as PersonMilitaryRifleIconSolidSharp, PersonMilitaryRifleIconThin as PersonMilitaryRifleIconThinSharp } from "../static/sharp/p.js";
import { PersonMilitaryRifleIconLight as PersonMilitaryRifleIconLightSharpDuotone, PersonMilitaryRifleIconRegular as PersonMilitaryRifleIconRegularSharpDuotone, PersonMilitaryRifleIconSolid as PersonMilitaryRifleIconSolidSharpDuotone, PersonMilitaryRifleIconThin as PersonMilitaryRifleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonMilitaryRifleIconLightClassic,
    "regular": PersonMilitaryRifleIconRegularClassic,
    "solid": PersonMilitaryRifleIconSolidClassic,
    "thin": PersonMilitaryRifleIconThinClassic,
  },
  "duotone": {
    "default": PersonMilitaryRifleIconDefaultDuotone,
    "light": PersonMilitaryRifleIconLightDuotone,
    "regular": PersonMilitaryRifleIconRegularDuotone,
    "thin": PersonMilitaryRifleIconThinDuotone,
  },
  "sharp": {
    "light": PersonMilitaryRifleIconLightSharp,
    "regular": PersonMilitaryRifleIconRegularSharp,
    "solid": PersonMilitaryRifleIconSolidSharp,
    "thin": PersonMilitaryRifleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonMilitaryRifleIconLightSharpDuotone,
    "regular": PersonMilitaryRifleIconRegularSharpDuotone,
    "solid": PersonMilitaryRifleIconSolidSharpDuotone,
    "thin": PersonMilitaryRifleIconThinSharpDuotone,
  },
};

export const PersonMilitaryRifleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
