import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AwardSimpleIconLight as AwardSimpleIconLightClassic, AwardSimpleIconRegular as AwardSimpleIconRegularClassic, AwardSimpleIconSolid as AwardSimpleIconSolidClassic, AwardSimpleIconThin as AwardSimpleIconThinClassic } from "../static/classic/a.js";
import { AwardSimpleIconDefault as AwardSimpleIconDefaultDuotone, AwardSimpleIconLight as AwardSimpleIconLightDuotone, AwardSimpleIconRegular as AwardSimpleIconRegularDuotone, AwardSimpleIconThin as AwardSimpleIconThinDuotone } from "../static/duotone/a.js";
import { AwardSimpleIconLight as AwardSimpleIconLightSharp, AwardSimpleIconRegular as AwardSimpleIconRegularSharp, AwardSimpleIconSolid as AwardSimpleIconSolidSharp, AwardSimpleIconThin as AwardSimpleIconThinSharp } from "../static/sharp/a.js";
import { AwardSimpleIconLight as AwardSimpleIconLightSharpDuotone, AwardSimpleIconRegular as AwardSimpleIconRegularSharpDuotone, AwardSimpleIconSolid as AwardSimpleIconSolidSharpDuotone, AwardSimpleIconThin as AwardSimpleIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AwardSimpleIconLightClassic,
    "regular": AwardSimpleIconRegularClassic,
    "solid": AwardSimpleIconSolidClassic,
    "thin": AwardSimpleIconThinClassic,
  },
  "duotone": {
    "default": AwardSimpleIconDefaultDuotone,
    "light": AwardSimpleIconLightDuotone,
    "regular": AwardSimpleIconRegularDuotone,
    "thin": AwardSimpleIconThinDuotone,
  },
  "sharp": {
    "light": AwardSimpleIconLightSharp,
    "regular": AwardSimpleIconRegularSharp,
    "solid": AwardSimpleIconSolidSharp,
    "thin": AwardSimpleIconThinSharp,
  },
  "sharp-duotone": {
    "light": AwardSimpleIconLightSharpDuotone,
    "regular": AwardSimpleIconRegularSharpDuotone,
    "solid": AwardSimpleIconSolidSharpDuotone,
    "thin": AwardSimpleIconThinSharpDuotone,
  },
};

export const AwardSimpleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
