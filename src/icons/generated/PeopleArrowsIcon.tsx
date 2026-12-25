import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleArrowsIconLight as PeopleArrowsIconLightClassic, PeopleArrowsIconRegular as PeopleArrowsIconRegularClassic, PeopleArrowsIconSolid as PeopleArrowsIconSolidClassic, PeopleArrowsIconThin as PeopleArrowsIconThinClassic } from "../static/classic/p.js";
import { PeopleArrowsIconDefault as PeopleArrowsIconDefaultDuotone, PeopleArrowsIconLight as PeopleArrowsIconLightDuotone, PeopleArrowsIconRegular as PeopleArrowsIconRegularDuotone, PeopleArrowsIconThin as PeopleArrowsIconThinDuotone } from "../static/duotone/p.js";
import { PeopleArrowsIconLight as PeopleArrowsIconLightSharp, PeopleArrowsIconRegular as PeopleArrowsIconRegularSharp, PeopleArrowsIconSolid as PeopleArrowsIconSolidSharp, PeopleArrowsIconThin as PeopleArrowsIconThinSharp } from "../static/sharp/p.js";
import { PeopleArrowsIconLight as PeopleArrowsIconLightSharpDuotone, PeopleArrowsIconRegular as PeopleArrowsIconRegularSharpDuotone, PeopleArrowsIconSolid as PeopleArrowsIconSolidSharpDuotone, PeopleArrowsIconThin as PeopleArrowsIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleArrowsIconLightClassic,
    "regular": PeopleArrowsIconRegularClassic,
    "solid": PeopleArrowsIconSolidClassic,
    "thin": PeopleArrowsIconThinClassic,
  },
  "duotone": {
    "default": PeopleArrowsIconDefaultDuotone,
    "light": PeopleArrowsIconLightDuotone,
    "regular": PeopleArrowsIconRegularDuotone,
    "thin": PeopleArrowsIconThinDuotone,
  },
  "sharp": {
    "light": PeopleArrowsIconLightSharp,
    "regular": PeopleArrowsIconRegularSharp,
    "solid": PeopleArrowsIconSolidSharp,
    "thin": PeopleArrowsIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleArrowsIconLightSharpDuotone,
    "regular": PeopleArrowsIconRegularSharpDuotone,
    "solid": PeopleArrowsIconSolidSharpDuotone,
    "thin": PeopleArrowsIconThinSharpDuotone,
  },
};

export const PeopleArrowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
