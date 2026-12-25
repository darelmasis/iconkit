import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FrostyHeadIconLight as FrostyHeadIconLightClassic, FrostyHeadIconRegular as FrostyHeadIconRegularClassic, FrostyHeadIconSolid as FrostyHeadIconSolidClassic, FrostyHeadIconThin as FrostyHeadIconThinClassic } from "../static/classic/f.js";
import { FrostyHeadIconDefault as FrostyHeadIconDefaultDuotone, FrostyHeadIconLight as FrostyHeadIconLightDuotone, FrostyHeadIconRegular as FrostyHeadIconRegularDuotone, FrostyHeadIconThin as FrostyHeadIconThinDuotone } from "../static/duotone/f.js";
import { FrostyHeadIconLight as FrostyHeadIconLightSharp, FrostyHeadIconRegular as FrostyHeadIconRegularSharp, FrostyHeadIconSolid as FrostyHeadIconSolidSharp, FrostyHeadIconThin as FrostyHeadIconThinSharp } from "../static/sharp/f.js";
import { FrostyHeadIconLight as FrostyHeadIconLightSharpDuotone, FrostyHeadIconRegular as FrostyHeadIconRegularSharpDuotone, FrostyHeadIconSolid as FrostyHeadIconSolidSharpDuotone, FrostyHeadIconThin as FrostyHeadIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FrostyHeadIconLightClassic,
    "regular": FrostyHeadIconRegularClassic,
    "solid": FrostyHeadIconSolidClassic,
    "thin": FrostyHeadIconThinClassic,
  },
  "duotone": {
    "default": FrostyHeadIconDefaultDuotone,
    "light": FrostyHeadIconLightDuotone,
    "regular": FrostyHeadIconRegularDuotone,
    "thin": FrostyHeadIconThinDuotone,
  },
  "sharp": {
    "light": FrostyHeadIconLightSharp,
    "regular": FrostyHeadIconRegularSharp,
    "solid": FrostyHeadIconSolidSharp,
    "thin": FrostyHeadIconThinSharp,
  },
  "sharp-duotone": {
    "light": FrostyHeadIconLightSharpDuotone,
    "regular": FrostyHeadIconRegularSharpDuotone,
    "solid": FrostyHeadIconSolidSharpDuotone,
    "thin": FrostyHeadIconThinSharpDuotone,
  },
};

export const FrostyHeadIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
