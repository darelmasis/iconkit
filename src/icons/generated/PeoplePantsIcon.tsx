import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeoplePantsIconLight as PeoplePantsIconLightClassic, PeoplePantsIconRegular as PeoplePantsIconRegularClassic, PeoplePantsIconSolid as PeoplePantsIconSolidClassic, PeoplePantsIconThin as PeoplePantsIconThinClassic } from "../static/classic/p.js";
import { PeoplePantsIconDefault as PeoplePantsIconDefaultDuotone, PeoplePantsIconLight as PeoplePantsIconLightDuotone, PeoplePantsIconRegular as PeoplePantsIconRegularDuotone, PeoplePantsIconThin as PeoplePantsIconThinDuotone } from "../static/duotone/p.js";
import { PeoplePantsIconLight as PeoplePantsIconLightSharp, PeoplePantsIconRegular as PeoplePantsIconRegularSharp, PeoplePantsIconSolid as PeoplePantsIconSolidSharp, PeoplePantsIconThin as PeoplePantsIconThinSharp } from "../static/sharp/p.js";
import { PeoplePantsIconLight as PeoplePantsIconLightSharpDuotone, PeoplePantsIconRegular as PeoplePantsIconRegularSharpDuotone, PeoplePantsIconSolid as PeoplePantsIconSolidSharpDuotone, PeoplePantsIconThin as PeoplePantsIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeoplePantsIconLightClassic,
    "regular": PeoplePantsIconRegularClassic,
    "solid": PeoplePantsIconSolidClassic,
    "thin": PeoplePantsIconThinClassic,
  },
  "duotone": {
    "default": PeoplePantsIconDefaultDuotone,
    "light": PeoplePantsIconLightDuotone,
    "regular": PeoplePantsIconRegularDuotone,
    "thin": PeoplePantsIconThinDuotone,
  },
  "sharp": {
    "light": PeoplePantsIconLightSharp,
    "regular": PeoplePantsIconRegularSharp,
    "solid": PeoplePantsIconSolidSharp,
    "thin": PeoplePantsIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeoplePantsIconLightSharpDuotone,
    "regular": PeoplePantsIconRegularSharpDuotone,
    "solid": PeoplePantsIconSolidSharpDuotone,
    "thin": PeoplePantsIconThinSharpDuotone,
  },
};

export const PeoplePantsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
