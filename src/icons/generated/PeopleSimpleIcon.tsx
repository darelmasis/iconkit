import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleSimpleIconLight as PeopleSimpleIconLightClassic, PeopleSimpleIconRegular as PeopleSimpleIconRegularClassic, PeopleSimpleIconSolid as PeopleSimpleIconSolidClassic, PeopleSimpleIconThin as PeopleSimpleIconThinClassic } from "../static/classic/p.js";
import { PeopleSimpleIconDefault as PeopleSimpleIconDefaultDuotone, PeopleSimpleIconLight as PeopleSimpleIconLightDuotone, PeopleSimpleIconRegular as PeopleSimpleIconRegularDuotone, PeopleSimpleIconThin as PeopleSimpleIconThinDuotone } from "../static/duotone/p.js";
import { PeopleSimpleIconLight as PeopleSimpleIconLightSharp, PeopleSimpleIconRegular as PeopleSimpleIconRegularSharp, PeopleSimpleIconSolid as PeopleSimpleIconSolidSharp, PeopleSimpleIconThin as PeopleSimpleIconThinSharp } from "../static/sharp/p.js";
import { PeopleSimpleIconLight as PeopleSimpleIconLightSharpDuotone, PeopleSimpleIconRegular as PeopleSimpleIconRegularSharpDuotone, PeopleSimpleIconSolid as PeopleSimpleIconSolidSharpDuotone, PeopleSimpleIconThin as PeopleSimpleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleSimpleIconLightClassic,
    "regular": PeopleSimpleIconRegularClassic,
    "solid": PeopleSimpleIconSolidClassic,
    "thin": PeopleSimpleIconThinClassic,
  },
  "duotone": {
    "default": PeopleSimpleIconDefaultDuotone,
    "light": PeopleSimpleIconLightDuotone,
    "regular": PeopleSimpleIconRegularDuotone,
    "thin": PeopleSimpleIconThinDuotone,
  },
  "sharp": {
    "light": PeopleSimpleIconLightSharp,
    "regular": PeopleSimpleIconRegularSharp,
    "solid": PeopleSimpleIconSolidSharp,
    "thin": PeopleSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleSimpleIconLightSharpDuotone,
    "regular": PeopleSimpleIconRegularSharpDuotone,
    "solid": PeopleSimpleIconSolidSharpDuotone,
    "thin": PeopleSimpleIconThinSharpDuotone,
  },
};

export const PeopleSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
