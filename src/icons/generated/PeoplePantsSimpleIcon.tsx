import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeoplePantsSimpleIconLight as PeoplePantsSimpleIconLightClassic, PeoplePantsSimpleIconRegular as PeoplePantsSimpleIconRegularClassic, PeoplePantsSimpleIconSolid as PeoplePantsSimpleIconSolidClassic, PeoplePantsSimpleIconThin as PeoplePantsSimpleIconThinClassic } from "../static/classic/p.js";
import { PeoplePantsSimpleIconDefault as PeoplePantsSimpleIconDefaultDuotone, PeoplePantsSimpleIconLight as PeoplePantsSimpleIconLightDuotone, PeoplePantsSimpleIconRegular as PeoplePantsSimpleIconRegularDuotone, PeoplePantsSimpleIconThin as PeoplePantsSimpleIconThinDuotone } from "../static/duotone/p.js";
import { PeoplePantsSimpleIconLight as PeoplePantsSimpleIconLightSharp, PeoplePantsSimpleIconRegular as PeoplePantsSimpleIconRegularSharp, PeoplePantsSimpleIconSolid as PeoplePantsSimpleIconSolidSharp, PeoplePantsSimpleIconThin as PeoplePantsSimpleIconThinSharp } from "../static/sharp/p.js";
import { PeoplePantsSimpleIconLight as PeoplePantsSimpleIconLightSharpDuotone, PeoplePantsSimpleIconRegular as PeoplePantsSimpleIconRegularSharpDuotone, PeoplePantsSimpleIconSolid as PeoplePantsSimpleIconSolidSharpDuotone, PeoplePantsSimpleIconThin as PeoplePantsSimpleIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeoplePantsSimpleIconLightClassic,
    "regular": PeoplePantsSimpleIconRegularClassic,
    "solid": PeoplePantsSimpleIconSolidClassic,
    "thin": PeoplePantsSimpleIconThinClassic,
  },
  "duotone": {
    "default": PeoplePantsSimpleIconDefaultDuotone,
    "light": PeoplePantsSimpleIconLightDuotone,
    "regular": PeoplePantsSimpleIconRegularDuotone,
    "thin": PeoplePantsSimpleIconThinDuotone,
  },
  "sharp": {
    "light": PeoplePantsSimpleIconLightSharp,
    "regular": PeoplePantsSimpleIconRegularSharp,
    "solid": PeoplePantsSimpleIconSolidSharp,
    "thin": PeoplePantsSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeoplePantsSimpleIconLightSharpDuotone,
    "regular": PeoplePantsSimpleIconRegularSharpDuotone,
    "solid": PeoplePantsSimpleIconSolidSharpDuotone,
    "thin": PeoplePantsSimpleIconThinSharpDuotone,
  },
};

export const PeoplePantsSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
