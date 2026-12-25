import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PeoplePullingIconLight as PeoplePullingIconLightClassic, PeoplePullingIconRegular as PeoplePullingIconRegularClassic, PeoplePullingIconSolid as PeoplePullingIconSolidClassic, PeoplePullingIconThin as PeoplePullingIconThinClassic } from "../static/classic/p.js";
import { PeoplePullingIconDefault as PeoplePullingIconDefaultDuotone, PeoplePullingIconLight as PeoplePullingIconLightDuotone, PeoplePullingIconRegular as PeoplePullingIconRegularDuotone, PeoplePullingIconThin as PeoplePullingIconThinDuotone } from "../static/duotone/p.js";
import { PeoplePullingIconLight as PeoplePullingIconLightSharp, PeoplePullingIconRegular as PeoplePullingIconRegularSharp, PeoplePullingIconSolid as PeoplePullingIconSolidSharp, PeoplePullingIconThin as PeoplePullingIconThinSharp } from "../static/sharp/p.js";
import { PeoplePullingIconLight as PeoplePullingIconLightSharpDuotone, PeoplePullingIconRegular as PeoplePullingIconRegularSharpDuotone, PeoplePullingIconSolid as PeoplePullingIconSolidSharpDuotone, PeoplePullingIconThin as PeoplePullingIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PeoplePullingIconLightClassic,
    "regular": PeoplePullingIconRegularClassic,
    "solid": PeoplePullingIconSolidClassic,
    "thin": PeoplePullingIconThinClassic,
  },
  "duotone": {
    "default": PeoplePullingIconDefaultDuotone,
    "light": PeoplePullingIconLightDuotone,
    "regular": PeoplePullingIconRegularDuotone,
    "thin": PeoplePullingIconThinDuotone,
  },
  "sharp": {
    "light": PeoplePullingIconLightSharp,
    "regular": PeoplePullingIconRegularSharp,
    "solid": PeoplePullingIconSolidSharp,
    "thin": PeoplePullingIconThinSharp,
  },
  "sharp-duotone": {
    "light": PeoplePullingIconLightSharpDuotone,
    "regular": PeoplePullingIconRegularSharpDuotone,
    "solid": PeoplePullingIconSolidSharpDuotone,
    "thin": PeoplePullingIconThinSharpDuotone,
  },
};

export const PeoplePullingIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
