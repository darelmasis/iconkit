import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleIconLight as PeopleIconLightClassic, PeopleIconRegular as PeopleIconRegularClassic, PeopleIconSolid as PeopleIconSolidClassic, PeopleIconThin as PeopleIconThinClassic } from "../static/classic/p.js";
import { PeopleIconDefault as PeopleIconDefaultDuotone, PeopleIconLight as PeopleIconLightDuotone, PeopleIconRegular as PeopleIconRegularDuotone, PeopleIconThin as PeopleIconThinDuotone } from "../static/duotone/p.js";
import { PeopleIconLight as PeopleIconLightSharp, PeopleIconRegular as PeopleIconRegularSharp, PeopleIconSolid as PeopleIconSolidSharp, PeopleIconThin as PeopleIconThinSharp } from "../static/sharp/p.js";
import { PeopleIconLight as PeopleIconLightSharpDuotone, PeopleIconRegular as PeopleIconRegularSharpDuotone, PeopleIconSolid as PeopleIconSolidSharpDuotone, PeopleIconThin as PeopleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleIconLightClassic,
    "regular": PeopleIconRegularClassic,
    "solid": PeopleIconSolidClassic,
    "thin": PeopleIconThinClassic,
  },
  "duotone": {
    "default": PeopleIconDefaultDuotone,
    "light": PeopleIconLightDuotone,
    "regular": PeopleIconRegularDuotone,
    "thin": PeopleIconThinDuotone,
  },
  "sharp": {
    "light": PeopleIconLightSharp,
    "regular": PeopleIconRegularSharp,
    "solid": PeopleIconSolidSharp,
    "thin": PeopleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleIconLightSharpDuotone,
    "regular": PeopleIconRegularSharpDuotone,
    "solid": PeopleIconSolidSharpDuotone,
    "thin": PeopleIconThinSharpDuotone,
  },
};

export const PeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
