import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeopleCarryIconLight as PeopleCarryIconLightClassic, PeopleCarryIconRegular as PeopleCarryIconRegularClassic, PeopleCarryIconSolid as PeopleCarryIconSolidClassic, PeopleCarryIconThin as PeopleCarryIconThinClassic } from "../static/classic/p.js";
import { PeopleCarryIconDefault as PeopleCarryIconDefaultDuotone, PeopleCarryIconLight as PeopleCarryIconLightDuotone, PeopleCarryIconRegular as PeopleCarryIconRegularDuotone, PeopleCarryIconThin as PeopleCarryIconThinDuotone } from "../static/duotone/p.js";
import { PeopleCarryIconLight as PeopleCarryIconLightSharp, PeopleCarryIconRegular as PeopleCarryIconRegularSharp, PeopleCarryIconSolid as PeopleCarryIconSolidSharp, PeopleCarryIconThin as PeopleCarryIconThinSharp } from "../static/sharp/p.js";
import { PeopleCarryIconLight as PeopleCarryIconLightSharpDuotone, PeopleCarryIconRegular as PeopleCarryIconRegularSharpDuotone, PeopleCarryIconSolid as PeopleCarryIconSolidSharpDuotone, PeopleCarryIconThin as PeopleCarryIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeopleCarryIconLightClassic,
    "regular": PeopleCarryIconRegularClassic,
    "solid": PeopleCarryIconSolidClassic,
    "thin": PeopleCarryIconThinClassic,
  },
  "duotone": {
    "default": PeopleCarryIconDefaultDuotone,
    "light": PeopleCarryIconLightDuotone,
    "regular": PeopleCarryIconRegularDuotone,
    "thin": PeopleCarryIconThinDuotone,
  },
  "sharp": {
    "light": PeopleCarryIconLightSharp,
    "regular": PeopleCarryIconRegularSharp,
    "solid": PeopleCarryIconSolidSharp,
    "thin": PeopleCarryIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeopleCarryIconLightSharpDuotone,
    "regular": PeopleCarryIconRegularSharpDuotone,
    "solid": PeopleCarryIconSolidSharpDuotone,
    "thin": PeopleCarryIconThinSharpDuotone,
  },
};

export const PeopleCarryIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
