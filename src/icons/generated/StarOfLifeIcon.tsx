import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StarOfLifeIconLight as StarOfLifeIconLightClassic, StarOfLifeIconRegular as StarOfLifeIconRegularClassic, StarOfLifeIconSolid as StarOfLifeIconSolidClassic, StarOfLifeIconThin as StarOfLifeIconThinClassic } from "../static/classic/s.js";
import { StarOfLifeIconLight as StarOfLifeIconLightDuotone, StarOfLifeIconRegular as StarOfLifeIconRegularDuotone, StarOfLifeIconThin as StarOfLifeIconThinDuotone } from "../static/duotone/s.js";
import { StarOfLifeIconLight as StarOfLifeIconLightSharp, StarOfLifeIconRegular as StarOfLifeIconRegularSharp, StarOfLifeIconSolid as StarOfLifeIconSolidSharp, StarOfLifeIconThin as StarOfLifeIconThinSharp } from "../static/sharp/s.js";
import { StarOfLifeIconLight as StarOfLifeIconLightSharpDuotone, StarOfLifeIconRegular as StarOfLifeIconRegularSharpDuotone, StarOfLifeIconThin as StarOfLifeIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StarOfLifeIconLightClassic,
    "regular": StarOfLifeIconRegularClassic,
    "solid": StarOfLifeIconSolidClassic,
    "thin": StarOfLifeIconThinClassic,
  },
  "duotone": {
    "light": StarOfLifeIconLightDuotone,
    "regular": StarOfLifeIconRegularDuotone,
    "thin": StarOfLifeIconThinDuotone,
  },
  "sharp": {
    "light": StarOfLifeIconLightSharp,
    "regular": StarOfLifeIconRegularSharp,
    "solid": StarOfLifeIconSolidSharp,
    "thin": StarOfLifeIconThinSharp,
  },
  "sharp-duotone": {
    "light": StarOfLifeIconLightSharpDuotone,
    "regular": StarOfLifeIconRegularSharpDuotone,
    "thin": StarOfLifeIconThinSharpDuotone,
  },
};

export const StarOfLifeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
