import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowProgressIconLight as ArrowProgressIconLightClassic, ArrowProgressIconRegular as ArrowProgressIconRegularClassic, ArrowProgressIconSolid as ArrowProgressIconSolidClassic, ArrowProgressIconThin as ArrowProgressIconThinClassic } from "../static/classic/a.js";
import { ArrowProgressIconDefault as ArrowProgressIconDefaultDuotone, ArrowProgressIconLight as ArrowProgressIconLightDuotone, ArrowProgressIconRegular as ArrowProgressIconRegularDuotone, ArrowProgressIconThin as ArrowProgressIconThinDuotone } from "../static/duotone/a.js";
import { ArrowProgressIconLight as ArrowProgressIconLightSharp, ArrowProgressIconRegular as ArrowProgressIconRegularSharp, ArrowProgressIconSolid as ArrowProgressIconSolidSharp, ArrowProgressIconThin as ArrowProgressIconThinSharp } from "../static/sharp/a.js";
import { ArrowProgressIconLight as ArrowProgressIconLightSharpDuotone, ArrowProgressIconRegular as ArrowProgressIconRegularSharpDuotone, ArrowProgressIconSolid as ArrowProgressIconSolidSharpDuotone, ArrowProgressIconThin as ArrowProgressIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowProgressIconLightClassic,
    "regular": ArrowProgressIconRegularClassic,
    "solid": ArrowProgressIconSolidClassic,
    "thin": ArrowProgressIconThinClassic,
  },
  "duotone": {
    "default": ArrowProgressIconDefaultDuotone,
    "light": ArrowProgressIconLightDuotone,
    "regular": ArrowProgressIconRegularDuotone,
    "thin": ArrowProgressIconThinDuotone,
  },
  "sharp": {
    "light": ArrowProgressIconLightSharp,
    "regular": ArrowProgressIconRegularSharp,
    "solid": ArrowProgressIconSolidSharp,
    "thin": ArrowProgressIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowProgressIconLightSharpDuotone,
    "regular": ArrowProgressIconRegularSharpDuotone,
    "solid": ArrowProgressIconSolidSharpDuotone,
    "thin": ArrowProgressIconThinSharpDuotone,
  },
};

export const ArrowProgressIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
