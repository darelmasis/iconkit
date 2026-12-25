import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AwardIconLight as AwardIconLightClassic, AwardIconRegular as AwardIconRegularClassic, AwardIconSolid as AwardIconSolidClassic, AwardIconThin as AwardIconThinClassic } from "../static/classic/a.js";
import { AwardIconDefault as AwardIconDefaultDuotone, AwardIconLight as AwardIconLightDuotone, AwardIconRegular as AwardIconRegularDuotone, AwardIconThin as AwardIconThinDuotone } from "../static/duotone/a.js";
import { AwardIconLight as AwardIconLightSharp, AwardIconRegular as AwardIconRegularSharp, AwardIconSolid as AwardIconSolidSharp, AwardIconThin as AwardIconThinSharp } from "../static/sharp/a.js";
import { AwardIconLight as AwardIconLightSharpDuotone, AwardIconRegular as AwardIconRegularSharpDuotone, AwardIconSolid as AwardIconSolidSharpDuotone, AwardIconThin as AwardIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AwardIconLightClassic,
    "regular": AwardIconRegularClassic,
    "solid": AwardIconSolidClassic,
    "thin": AwardIconThinClassic,
  },
  "duotone": {
    "default": AwardIconDefaultDuotone,
    "light": AwardIconLightDuotone,
    "regular": AwardIconRegularDuotone,
    "thin": AwardIconThinDuotone,
  },
  "sharp": {
    "light": AwardIconLightSharp,
    "regular": AwardIconRegularSharp,
    "solid": AwardIconSolidSharp,
    "thin": AwardIconThinSharp,
  },
  "sharp-duotone": {
    "light": AwardIconLightSharpDuotone,
    "regular": AwardIconRegularSharpDuotone,
    "solid": AwardIconSolidSharpDuotone,
    "thin": AwardIconThinSharpDuotone,
  },
};

export const AwardIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
