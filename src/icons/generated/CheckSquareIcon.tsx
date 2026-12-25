import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { CheckSquareIconLight as CheckSquareIconLightClassic, CheckSquareIconRegular as CheckSquareIconRegularClassic, CheckSquareIconSolid as CheckSquareIconSolidClassic, CheckSquareIconThin as CheckSquareIconThinClassic } from "../static/classic/c.js";
import { CheckSquareIconDefault as CheckSquareIconDefaultDuotone, CheckSquareIconLight as CheckSquareIconLightDuotone, CheckSquareIconRegular as CheckSquareIconRegularDuotone, CheckSquareIconThin as CheckSquareIconThinDuotone } from "../static/duotone/c.js";
import { CheckSquareIconLight as CheckSquareIconLightSharp, CheckSquareIconRegular as CheckSquareIconRegularSharp, CheckSquareIconSolid as CheckSquareIconSolidSharp, CheckSquareIconThin as CheckSquareIconThinSharp } from "../static/sharp/c.js";
import { CheckSquareIconLight as CheckSquareIconLightSharpDuotone, CheckSquareIconRegular as CheckSquareIconRegularSharpDuotone, CheckSquareIconSolid as CheckSquareIconSolidSharpDuotone, CheckSquareIconThin as CheckSquareIconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": CheckSquareIconLightClassic,
    "regular": CheckSquareIconRegularClassic,
    "solid": CheckSquareIconSolidClassic,
    "thin": CheckSquareIconThinClassic,
  },
  "duotone": {
    "default": CheckSquareIconDefaultDuotone,
    "light": CheckSquareIconLightDuotone,
    "regular": CheckSquareIconRegularDuotone,
    "thin": CheckSquareIconThinDuotone,
  },
  "sharp": {
    "light": CheckSquareIconLightSharp,
    "regular": CheckSquareIconRegularSharp,
    "solid": CheckSquareIconSolidSharp,
    "thin": CheckSquareIconThinSharp,
  },
  "sharp-duotone": {
    "light": CheckSquareIconLightSharpDuotone,
    "regular": CheckSquareIconRegularSharpDuotone,
    "solid": CheckSquareIconSolidSharpDuotone,
    "thin": CheckSquareIconThinSharpDuotone,
  },
};

export const CheckSquareIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
