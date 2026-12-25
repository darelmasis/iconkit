import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowSquareDownIconLight as ArrowSquareDownIconLightClassic, ArrowSquareDownIconRegular as ArrowSquareDownIconRegularClassic, ArrowSquareDownIconSolid as ArrowSquareDownIconSolidClassic, ArrowSquareDownIconThin as ArrowSquareDownIconThinClassic } from "../static/classic/a.js";
import { ArrowSquareDownIconDefault as ArrowSquareDownIconDefaultDuotone, ArrowSquareDownIconLight as ArrowSquareDownIconLightDuotone, ArrowSquareDownIconRegular as ArrowSquareDownIconRegularDuotone, ArrowSquareDownIconThin as ArrowSquareDownIconThinDuotone } from "../static/duotone/a.js";
import { ArrowSquareDownIconLight as ArrowSquareDownIconLightSharp, ArrowSquareDownIconRegular as ArrowSquareDownIconRegularSharp, ArrowSquareDownIconSolid as ArrowSquareDownIconSolidSharp, ArrowSquareDownIconThin as ArrowSquareDownIconThinSharp } from "../static/sharp/a.js";
import { ArrowSquareDownIconLight as ArrowSquareDownIconLightSharpDuotone, ArrowSquareDownIconRegular as ArrowSquareDownIconRegularSharpDuotone, ArrowSquareDownIconSolid as ArrowSquareDownIconSolidSharpDuotone, ArrowSquareDownIconThin as ArrowSquareDownIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowSquareDownIconLightClassic,
    "regular": ArrowSquareDownIconRegularClassic,
    "solid": ArrowSquareDownIconSolidClassic,
    "thin": ArrowSquareDownIconThinClassic,
  },
  "duotone": {
    "default": ArrowSquareDownIconDefaultDuotone,
    "light": ArrowSquareDownIconLightDuotone,
    "regular": ArrowSquareDownIconRegularDuotone,
    "thin": ArrowSquareDownIconThinDuotone,
  },
  "sharp": {
    "light": ArrowSquareDownIconLightSharp,
    "regular": ArrowSquareDownIconRegularSharp,
    "solid": ArrowSquareDownIconSolidSharp,
    "thin": ArrowSquareDownIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowSquareDownIconLightSharpDuotone,
    "regular": ArrowSquareDownIconRegularSharpDuotone,
    "solid": ArrowSquareDownIconSolidSharpDuotone,
    "thin": ArrowSquareDownIconThinSharpDuotone,
  },
};

export const ArrowSquareDownIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
