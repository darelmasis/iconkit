import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { StairsIconLight as StairsIconLightClassic, StairsIconRegular as StairsIconRegularClassic, StairsIconSolid as StairsIconSolidClassic, StairsIconThin as StairsIconThinClassic } from "../static/classic/s.js";
import { StairsIconDefault as StairsIconDefaultDuotone, StairsIconLight as StairsIconLightDuotone, StairsIconRegular as StairsIconRegularDuotone, StairsIconThin as StairsIconThinDuotone } from "../static/duotone/s.js";
import { StairsIconLight as StairsIconLightSharp, StairsIconRegular as StairsIconRegularSharp, StairsIconSolid as StairsIconSolidSharp, StairsIconThin as StairsIconThinSharp } from "../static/sharp/s.js";
import { StairsIconLight as StairsIconLightSharpDuotone, StairsIconRegular as StairsIconRegularSharpDuotone, StairsIconSolid as StairsIconSolidSharpDuotone, StairsIconThin as StairsIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": StairsIconLightClassic,
    "regular": StairsIconRegularClassic,
    "solid": StairsIconSolidClassic,
    "thin": StairsIconThinClassic,
  },
  "duotone": {
    "default": StairsIconDefaultDuotone,
    "light": StairsIconLightDuotone,
    "regular": StairsIconRegularDuotone,
    "thin": StairsIconThinDuotone,
  },
  "sharp": {
    "light": StairsIconLightSharp,
    "regular": StairsIconRegularSharp,
    "solid": StairsIconSolidSharp,
    "thin": StairsIconThinSharp,
  },
  "sharp-duotone": {
    "light": StairsIconLightSharpDuotone,
    "regular": StairsIconRegularSharpDuotone,
    "solid": StairsIconSolidSharpDuotone,
    "thin": StairsIconThinSharpDuotone,
  },
};

export const StairsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
