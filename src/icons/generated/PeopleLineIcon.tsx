import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleLineIconLight as PeopleLineIconLightClassic, PeopleLineIconRegular as PeopleLineIconRegularClassic, PeopleLineIconSolid as PeopleLineIconSolidClassic, PeopleLineIconThin as PeopleLineIconThinClassic } from "../static/classic/p.js";
import { PeopleLineIconDefault as PeopleLineIconDefaultDuotone, PeopleLineIconLight as PeopleLineIconLightDuotone, PeopleLineIconRegular as PeopleLineIconRegularDuotone, PeopleLineIconThin as PeopleLineIconThinDuotone } from "../static/duotone/p.js";
import { PeopleLineIconLight as PeopleLineIconLightSharp, PeopleLineIconRegular as PeopleLineIconRegularSharp, PeopleLineIconSolid as PeopleLineIconSolidSharp, PeopleLineIconThin as PeopleLineIconThinSharp } from "../static/sharp/p.js";
import { PeopleLineIconLight as PeopleLineIconLightSharpDuotone, PeopleLineIconRegular as PeopleLineIconRegularSharpDuotone, PeopleLineIconSolid as PeopleLineIconSolidSharpDuotone, PeopleLineIconThin as PeopleLineIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleLineIconLightClassic,
    "regular": PeopleLineIconRegularClassic,
    "solid": PeopleLineIconSolidClassic,
    "thin": PeopleLineIconThinClassic,
  },
  "duotone": {
    "default": PeopleLineIconDefaultDuotone,
    "light": PeopleLineIconLightDuotone,
    "regular": PeopleLineIconRegularDuotone,
    "thin": PeopleLineIconThinDuotone,
  },
  "sharp": {
    "light": PeopleLineIconLightSharp,
    "regular": PeopleLineIconRegularSharp,
    "solid": PeopleLineIconSolidSharp,
    "thin": PeopleLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleLineIconLightSharpDuotone,
    "regular": PeopleLineIconRegularSharpDuotone,
    "solid": PeopleLineIconSolidSharpDuotone,
    "thin": PeopleLineIconThinSharpDuotone,
  },
};

export const PeopleLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
