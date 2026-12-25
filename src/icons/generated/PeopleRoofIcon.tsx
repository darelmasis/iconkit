import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleRoofIconLight as PeopleRoofIconLightClassic, PeopleRoofIconRegular as PeopleRoofIconRegularClassic, PeopleRoofIconSolid as PeopleRoofIconSolidClassic, PeopleRoofIconThin as PeopleRoofIconThinClassic } from "../static/classic/p.js";
import { PeopleRoofIconDefault as PeopleRoofIconDefaultDuotone, PeopleRoofIconLight as PeopleRoofIconLightDuotone, PeopleRoofIconRegular as PeopleRoofIconRegularDuotone, PeopleRoofIconThin as PeopleRoofIconThinDuotone } from "../static/duotone/p.js";
import { PeopleRoofIconLight as PeopleRoofIconLightSharp, PeopleRoofIconRegular as PeopleRoofIconRegularSharp, PeopleRoofIconSolid as PeopleRoofIconSolidSharp, PeopleRoofIconThin as PeopleRoofIconThinSharp } from "../static/sharp/p.js";
import { PeopleRoofIconLight as PeopleRoofIconLightSharpDuotone, PeopleRoofIconRegular as PeopleRoofIconRegularSharpDuotone, PeopleRoofIconSolid as PeopleRoofIconSolidSharpDuotone, PeopleRoofIconThin as PeopleRoofIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleRoofIconLightClassic,
    "regular": PeopleRoofIconRegularClassic,
    "solid": PeopleRoofIconSolidClassic,
    "thin": PeopleRoofIconThinClassic,
  },
  "duotone": {
    "default": PeopleRoofIconDefaultDuotone,
    "light": PeopleRoofIconLightDuotone,
    "regular": PeopleRoofIconRegularDuotone,
    "thin": PeopleRoofIconThinDuotone,
  },
  "sharp": {
    "light": PeopleRoofIconLightSharp,
    "regular": PeopleRoofIconRegularSharp,
    "solid": PeopleRoofIconSolidSharp,
    "thin": PeopleRoofIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleRoofIconLightSharpDuotone,
    "regular": PeopleRoofIconRegularSharpDuotone,
    "solid": PeopleRoofIconSolidSharpDuotone,
    "thin": PeopleRoofIconThinSharpDuotone,
  },
};

export const PeopleRoofIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
