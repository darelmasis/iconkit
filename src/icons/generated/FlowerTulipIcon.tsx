import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FlowerTulipIconLight as FlowerTulipIconLightClassic, FlowerTulipIconRegular as FlowerTulipIconRegularClassic, FlowerTulipIconSolid as FlowerTulipIconSolidClassic, FlowerTulipIconThin as FlowerTulipIconThinClassic } from "../static/classic/f.js";
import { FlowerTulipIconDefault as FlowerTulipIconDefaultDuotone, FlowerTulipIconLight as FlowerTulipIconLightDuotone, FlowerTulipIconRegular as FlowerTulipIconRegularDuotone, FlowerTulipIconThin as FlowerTulipIconThinDuotone } from "../static/duotone/f.js";
import { FlowerTulipIconLight as FlowerTulipIconLightSharp, FlowerTulipIconRegular as FlowerTulipIconRegularSharp, FlowerTulipIconSolid as FlowerTulipIconSolidSharp, FlowerTulipIconThin as FlowerTulipIconThinSharp } from "../static/sharp/f.js";
import { FlowerTulipIconLight as FlowerTulipIconLightSharpDuotone, FlowerTulipIconRegular as FlowerTulipIconRegularSharpDuotone, FlowerTulipIconSolid as FlowerTulipIconSolidSharpDuotone, FlowerTulipIconThin as FlowerTulipIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FlowerTulipIconLightClassic,
    "regular": FlowerTulipIconRegularClassic,
    "solid": FlowerTulipIconSolidClassic,
    "thin": FlowerTulipIconThinClassic,
  },
  "duotone": {
    "default": FlowerTulipIconDefaultDuotone,
    "light": FlowerTulipIconLightDuotone,
    "regular": FlowerTulipIconRegularDuotone,
    "thin": FlowerTulipIconThinDuotone,
  },
  "sharp": {
    "light": FlowerTulipIconLightSharp,
    "regular": FlowerTulipIconRegularSharp,
    "solid": FlowerTulipIconSolidSharp,
    "thin": FlowerTulipIconThinSharp,
  },
  "sharp-duotone": {
    "light": FlowerTulipIconLightSharpDuotone,
    "regular": FlowerTulipIconRegularSharpDuotone,
    "solid": FlowerTulipIconSolidSharpDuotone,
    "thin": FlowerTulipIconThinSharpDuotone,
  },
};

export const FlowerTulipIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
