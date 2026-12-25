import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsRotateReverseIconLight as ArrowsRotateReverseIconLightClassic, ArrowsRotateReverseIconRegular as ArrowsRotateReverseIconRegularClassic, ArrowsRotateReverseIconSolid as ArrowsRotateReverseIconSolidClassic, ArrowsRotateReverseIconThin as ArrowsRotateReverseIconThinClassic } from "../static/classic/a.js";
import { ArrowsRotateReverseIconDefault as ArrowsRotateReverseIconDefaultDuotone, ArrowsRotateReverseIconLight as ArrowsRotateReverseIconLightDuotone, ArrowsRotateReverseIconRegular as ArrowsRotateReverseIconRegularDuotone, ArrowsRotateReverseIconThin as ArrowsRotateReverseIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsRotateReverseIconLight as ArrowsRotateReverseIconLightSharp, ArrowsRotateReverseIconRegular as ArrowsRotateReverseIconRegularSharp, ArrowsRotateReverseIconSolid as ArrowsRotateReverseIconSolidSharp, ArrowsRotateReverseIconThin as ArrowsRotateReverseIconThinSharp } from "../static/sharp/a.js";
import { ArrowsRotateReverseIconLight as ArrowsRotateReverseIconLightSharpDuotone, ArrowsRotateReverseIconRegular as ArrowsRotateReverseIconRegularSharpDuotone, ArrowsRotateReverseIconSolid as ArrowsRotateReverseIconSolidSharpDuotone, ArrowsRotateReverseIconThin as ArrowsRotateReverseIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsRotateReverseIconLightClassic,
    "regular": ArrowsRotateReverseIconRegularClassic,
    "solid": ArrowsRotateReverseIconSolidClassic,
    "thin": ArrowsRotateReverseIconThinClassic,
  },
  "duotone": {
    "default": ArrowsRotateReverseIconDefaultDuotone,
    "light": ArrowsRotateReverseIconLightDuotone,
    "regular": ArrowsRotateReverseIconRegularDuotone,
    "thin": ArrowsRotateReverseIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsRotateReverseIconLightSharp,
    "regular": ArrowsRotateReverseIconRegularSharp,
    "solid": ArrowsRotateReverseIconSolidSharp,
    "thin": ArrowsRotateReverseIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsRotateReverseIconLightSharpDuotone,
    "regular": ArrowsRotateReverseIconRegularSharpDuotone,
    "solid": ArrowsRotateReverseIconSolidSharpDuotone,
    "thin": ArrowsRotateReverseIconThinSharpDuotone,
  },
};

export const ArrowsRotateReverseIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
