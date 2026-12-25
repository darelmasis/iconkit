import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PersonShelterIconLight as PersonShelterIconLightClassic, PersonShelterIconRegular as PersonShelterIconRegularClassic, PersonShelterIconSolid as PersonShelterIconSolidClassic, PersonShelterIconThin as PersonShelterIconThinClassic } from "../static/classic/p.js";
import { PersonShelterIconDefault as PersonShelterIconDefaultDuotone, PersonShelterIconLight as PersonShelterIconLightDuotone, PersonShelterIconRegular as PersonShelterIconRegularDuotone, PersonShelterIconThin as PersonShelterIconThinDuotone } from "../static/duotone/p.js";
import { PersonShelterIconLight as PersonShelterIconLightSharp, PersonShelterIconRegular as PersonShelterIconRegularSharp, PersonShelterIconSolid as PersonShelterIconSolidSharp, PersonShelterIconThin as PersonShelterIconThinSharp } from "../static/sharp/p.js";
import { PersonShelterIconLight as PersonShelterIconLightSharpDuotone, PersonShelterIconRegular as PersonShelterIconRegularSharpDuotone, PersonShelterIconSolid as PersonShelterIconSolidSharpDuotone, PersonShelterIconThin as PersonShelterIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PersonShelterIconLightClassic,
    "regular": PersonShelterIconRegularClassic,
    "solid": PersonShelterIconSolidClassic,
    "thin": PersonShelterIconThinClassic,
  },
  "duotone": {
    "default": PersonShelterIconDefaultDuotone,
    "light": PersonShelterIconLightDuotone,
    "regular": PersonShelterIconRegularDuotone,
    "thin": PersonShelterIconThinDuotone,
  },
  "sharp": {
    "light": PersonShelterIconLightSharp,
    "regular": PersonShelterIconRegularSharp,
    "solid": PersonShelterIconSolidSharp,
    "thin": PersonShelterIconThinSharp,
  },
  "sharp-duotone": {
    "light": PersonShelterIconLightSharpDuotone,
    "regular": PersonShelterIconRegularSharpDuotone,
    "solid": PersonShelterIconSolidSharpDuotone,
    "thin": PersonShelterIconThinSharpDuotone,
  },
};

export const PersonShelterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
