import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightLongIconLight as ArrowRightLongIconLightClassic, ArrowRightLongIconRegular as ArrowRightLongIconRegularClassic, ArrowRightLongIconSolid as ArrowRightLongIconSolidClassic, ArrowRightLongIconThin as ArrowRightLongIconThinClassic } from "../static/classic/a.js";
import { ArrowRightLongIconDefault as ArrowRightLongIconDefaultDuotone, ArrowRightLongIconLight as ArrowRightLongIconLightDuotone, ArrowRightLongIconRegular as ArrowRightLongIconRegularDuotone, ArrowRightLongIconThin as ArrowRightLongIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightLongIconLight as ArrowRightLongIconLightSharp, ArrowRightLongIconRegular as ArrowRightLongIconRegularSharp, ArrowRightLongIconSolid as ArrowRightLongIconSolidSharp, ArrowRightLongIconThin as ArrowRightLongIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightLongIconLight as ArrowRightLongIconLightSharpDuotone, ArrowRightLongIconRegular as ArrowRightLongIconRegularSharpDuotone, ArrowRightLongIconSolid as ArrowRightLongIconSolidSharpDuotone, ArrowRightLongIconThin as ArrowRightLongIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightLongIconLightClassic,
    "regular": ArrowRightLongIconRegularClassic,
    "solid": ArrowRightLongIconSolidClassic,
    "thin": ArrowRightLongIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightLongIconDefaultDuotone,
    "light": ArrowRightLongIconLightDuotone,
    "regular": ArrowRightLongIconRegularDuotone,
    "thin": ArrowRightLongIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightLongIconLightSharp,
    "regular": ArrowRightLongIconRegularSharp,
    "solid": ArrowRightLongIconSolidSharp,
    "thin": ArrowRightLongIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightLongIconLightSharpDuotone,
    "regular": ArrowRightLongIconRegularSharpDuotone,
    "solid": ArrowRightLongIconSolidSharpDuotone,
    "thin": ArrowRightLongIconThinSharpDuotone,
  },
};

export const ArrowRightLongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
