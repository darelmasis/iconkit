import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightToCityIconLight as ArrowRightToCityIconLightClassic, ArrowRightToCityIconRegular as ArrowRightToCityIconRegularClassic, ArrowRightToCityIconSolid as ArrowRightToCityIconSolidClassic, ArrowRightToCityIconThin as ArrowRightToCityIconThinClassic } from "../static/classic/a.js";
import { ArrowRightToCityIconDefault as ArrowRightToCityIconDefaultDuotone, ArrowRightToCityIconLight as ArrowRightToCityIconLightDuotone, ArrowRightToCityIconRegular as ArrowRightToCityIconRegularDuotone, ArrowRightToCityIconThin as ArrowRightToCityIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightToCityIconLight as ArrowRightToCityIconLightSharp, ArrowRightToCityIconRegular as ArrowRightToCityIconRegularSharp, ArrowRightToCityIconSolid as ArrowRightToCityIconSolidSharp, ArrowRightToCityIconThin as ArrowRightToCityIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightToCityIconLight as ArrowRightToCityIconLightSharpDuotone, ArrowRightToCityIconRegular as ArrowRightToCityIconRegularSharpDuotone, ArrowRightToCityIconSolid as ArrowRightToCityIconSolidSharpDuotone, ArrowRightToCityIconThin as ArrowRightToCityIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightToCityIconLightClassic,
    "regular": ArrowRightToCityIconRegularClassic,
    "solid": ArrowRightToCityIconSolidClassic,
    "thin": ArrowRightToCityIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightToCityIconDefaultDuotone,
    "light": ArrowRightToCityIconLightDuotone,
    "regular": ArrowRightToCityIconRegularDuotone,
    "thin": ArrowRightToCityIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightToCityIconLightSharp,
    "regular": ArrowRightToCityIconRegularSharp,
    "solid": ArrowRightToCityIconSolidSharp,
    "thin": ArrowRightToCityIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightToCityIconLightSharpDuotone,
    "regular": ArrowRightToCityIconRegularSharpDuotone,
    "solid": ArrowRightToCityIconSolidSharpDuotone,
    "thin": ArrowRightToCityIconThinSharpDuotone,
  },
};

export const ArrowRightToCityIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
