import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PollPeopleIconLight as PollPeopleIconLightClassic, PollPeopleIconRegular as PollPeopleIconRegularClassic, PollPeopleIconSolid as PollPeopleIconSolidClassic, PollPeopleIconThin as PollPeopleIconThinClassic } from "../static/classic/p.js";
import { PollPeopleIconDefault as PollPeopleIconDefaultDuotone, PollPeopleIconLight as PollPeopleIconLightDuotone, PollPeopleIconRegular as PollPeopleIconRegularDuotone, PollPeopleIconThin as PollPeopleIconThinDuotone } from "../static/duotone/p.js";
import { PollPeopleIconLight as PollPeopleIconLightSharp, PollPeopleIconRegular as PollPeopleIconRegularSharp, PollPeopleIconSolid as PollPeopleIconSolidSharp, PollPeopleIconThin as PollPeopleIconThinSharp } from "../static/sharp/p.js";
import { PollPeopleIconLight as PollPeopleIconLightSharpDuotone, PollPeopleIconRegular as PollPeopleIconRegularSharpDuotone, PollPeopleIconSolid as PollPeopleIconSolidSharpDuotone, PollPeopleIconThin as PollPeopleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PollPeopleIconLightClassic,
    "regular": PollPeopleIconRegularClassic,
    "solid": PollPeopleIconSolidClassic,
    "thin": PollPeopleIconThinClassic,
  },
  "duotone": {
    "default": PollPeopleIconDefaultDuotone,
    "light": PollPeopleIconLightDuotone,
    "regular": PollPeopleIconRegularDuotone,
    "thin": PollPeopleIconThinDuotone,
  },
  "sharp": {
    "light": PollPeopleIconLightSharp,
    "regular": PollPeopleIconRegularSharp,
    "solid": PollPeopleIconSolidSharp,
    "thin": PollPeopleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PollPeopleIconLightSharpDuotone,
    "regular": PollPeopleIconRegularSharpDuotone,
    "solid": PollPeopleIconSolidSharpDuotone,
    "thin": PollPeopleIconThinSharpDuotone,
  },
};

export const PollPeopleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
