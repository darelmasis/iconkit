import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MoundIconLight as MoundIconLightClassic, MoundIconRegular as MoundIconRegularClassic, MoundIconSolid as MoundIconSolidClassic, MoundIconThin as MoundIconThinClassic } from "../static/classic/m.js";
import { MoundIconLight as MoundIconLightDuotone, MoundIconRegular as MoundIconRegularDuotone, MoundIconThin as MoundIconThinDuotone } from "../static/duotone/m.js";
import { MoundIconLight as MoundIconLightSharp, MoundIconRegular as MoundIconRegularSharp, MoundIconSolid as MoundIconSolidSharp, MoundIconThin as MoundIconThinSharp } from "../static/sharp/m.js";
import { MoundIconLight as MoundIconLightSharpDuotone, MoundIconRegular as MoundIconRegularSharpDuotone, MoundIconThin as MoundIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MoundIconLightClassic,
    "regular": MoundIconRegularClassic,
    "solid": MoundIconSolidClassic,
    "thin": MoundIconThinClassic,
  },
  "duotone": {
    "light": MoundIconLightDuotone,
    "regular": MoundIconRegularDuotone,
    "thin": MoundIconThinDuotone,
  },
  "sharp": {
    "light": MoundIconLightSharp,
    "regular": MoundIconRegularSharp,
    "solid": MoundIconSolidSharp,
    "thin": MoundIconThinSharp,
  },
  "sharp-duotone": {
    "light": MoundIconLightSharpDuotone,
    "regular": MoundIconRegularSharpDuotone,
    "thin": MoundIconThinSharpDuotone,
  },
};

export const MoundIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
