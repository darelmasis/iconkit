import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsIconLight as ArrowsIconLightClassic, ArrowsIconRegular as ArrowsIconRegularClassic, ArrowsIconSolid as ArrowsIconSolidClassic, ArrowsIconThin as ArrowsIconThinClassic } from "../static/classic/a.js";
import { ArrowsIconDefault as ArrowsIconDefaultDuotone, ArrowsIconLight as ArrowsIconLightDuotone, ArrowsIconRegular as ArrowsIconRegularDuotone, ArrowsIconThin as ArrowsIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsIconLight as ArrowsIconLightSharp, ArrowsIconRegular as ArrowsIconRegularSharp, ArrowsIconSolid as ArrowsIconSolidSharp, ArrowsIconThin as ArrowsIconThinSharp } from "../static/sharp/a.js";
import { ArrowsIconLight as ArrowsIconLightSharpDuotone, ArrowsIconRegular as ArrowsIconRegularSharpDuotone, ArrowsIconSolid as ArrowsIconSolidSharpDuotone, ArrowsIconThin as ArrowsIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsIconLightClassic,
    "regular": ArrowsIconRegularClassic,
    "solid": ArrowsIconSolidClassic,
    "thin": ArrowsIconThinClassic,
  },
  "duotone": {
    "default": ArrowsIconDefaultDuotone,
    "light": ArrowsIconLightDuotone,
    "regular": ArrowsIconRegularDuotone,
    "thin": ArrowsIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsIconLightSharp,
    "regular": ArrowsIconRegularSharp,
    "solid": ArrowsIconSolidSharp,
    "thin": ArrowsIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsIconLightSharpDuotone,
    "regular": ArrowsIconRegularSharpDuotone,
    "solid": ArrowsIconSolidSharpDuotone,
    "thin": ArrowsIconThinSharpDuotone,
  },
};

export const ArrowsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
