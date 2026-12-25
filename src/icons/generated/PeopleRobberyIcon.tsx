import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleRobberyIconLight as PeopleRobberyIconLightClassic, PeopleRobberyIconRegular as PeopleRobberyIconRegularClassic, PeopleRobberyIconSolid as PeopleRobberyIconSolidClassic, PeopleRobberyIconThin as PeopleRobberyIconThinClassic } from "../static/classic/p.js";
import { PeopleRobberyIconDefault as PeopleRobberyIconDefaultDuotone, PeopleRobberyIconLight as PeopleRobberyIconLightDuotone, PeopleRobberyIconRegular as PeopleRobberyIconRegularDuotone, PeopleRobberyIconThin as PeopleRobberyIconThinDuotone } from "../static/duotone/p.js";
import { PeopleRobberyIconLight as PeopleRobberyIconLightSharp, PeopleRobberyIconRegular as PeopleRobberyIconRegularSharp, PeopleRobberyIconSolid as PeopleRobberyIconSolidSharp, PeopleRobberyIconThin as PeopleRobberyIconThinSharp } from "../static/sharp/p.js";
import { PeopleRobberyIconLight as PeopleRobberyIconLightSharpDuotone, PeopleRobberyIconRegular as PeopleRobberyIconRegularSharpDuotone, PeopleRobberyIconSolid as PeopleRobberyIconSolidSharpDuotone, PeopleRobberyIconThin as PeopleRobberyIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleRobberyIconLightClassic,
    "regular": PeopleRobberyIconRegularClassic,
    "solid": PeopleRobberyIconSolidClassic,
    "thin": PeopleRobberyIconThinClassic,
  },
  "duotone": {
    "default": PeopleRobberyIconDefaultDuotone,
    "light": PeopleRobberyIconLightDuotone,
    "regular": PeopleRobberyIconRegularDuotone,
    "thin": PeopleRobberyIconThinDuotone,
  },
  "sharp": {
    "light": PeopleRobberyIconLightSharp,
    "regular": PeopleRobberyIconRegularSharp,
    "solid": PeopleRobberyIconSolidSharp,
    "thin": PeopleRobberyIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleRobberyIconLightSharpDuotone,
    "regular": PeopleRobberyIconRegularSharpDuotone,
    "solid": PeopleRobberyIconSolidSharpDuotone,
    "thin": PeopleRobberyIconThinSharpDuotone,
  },
};

export const PeopleRobberyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
