import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleGroupIconLight as PeopleGroupIconLightClassic, PeopleGroupIconRegular as PeopleGroupIconRegularClassic, PeopleGroupIconSolid as PeopleGroupIconSolidClassic, PeopleGroupIconThin as PeopleGroupIconThinClassic } from "../static/classic/p.js";
import { PeopleGroupIconDefault as PeopleGroupIconDefaultDuotone, PeopleGroupIconLight as PeopleGroupIconLightDuotone, PeopleGroupIconRegular as PeopleGroupIconRegularDuotone, PeopleGroupIconThin as PeopleGroupIconThinDuotone } from "../static/duotone/p.js";
import { PeopleGroupIconLight as PeopleGroupIconLightSharp, PeopleGroupIconRegular as PeopleGroupIconRegularSharp, PeopleGroupIconSolid as PeopleGroupIconSolidSharp, PeopleGroupIconThin as PeopleGroupIconThinSharp } from "../static/sharp/p.js";
import { PeopleGroupIconLight as PeopleGroupIconLightSharpDuotone, PeopleGroupIconRegular as PeopleGroupIconRegularSharpDuotone, PeopleGroupIconSolid as PeopleGroupIconSolidSharpDuotone, PeopleGroupIconThin as PeopleGroupIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleGroupIconLightClassic,
    "regular": PeopleGroupIconRegularClassic,
    "solid": PeopleGroupIconSolidClassic,
    "thin": PeopleGroupIconThinClassic,
  },
  "duotone": {
    "default": PeopleGroupIconDefaultDuotone,
    "light": PeopleGroupIconLightDuotone,
    "regular": PeopleGroupIconRegularDuotone,
    "thin": PeopleGroupIconThinDuotone,
  },
  "sharp": {
    "light": PeopleGroupIconLightSharp,
    "regular": PeopleGroupIconRegularSharp,
    "solid": PeopleGroupIconSolidSharp,
    "thin": PeopleGroupIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleGroupIconLightSharpDuotone,
    "regular": PeopleGroupIconRegularSharpDuotone,
    "solid": PeopleGroupIconSolidSharpDuotone,
    "thin": PeopleGroupIconThinSharpDuotone,
  },
};

export const PeopleGroupIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
