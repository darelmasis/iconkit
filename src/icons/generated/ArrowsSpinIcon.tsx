import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsSpinIconLight as ArrowsSpinIconLightClassic, ArrowsSpinIconRegular as ArrowsSpinIconRegularClassic, ArrowsSpinIconSolid as ArrowsSpinIconSolidClassic, ArrowsSpinIconThin as ArrowsSpinIconThinClassic } from "../static/classic/a.js";
import { ArrowsSpinIconDefault as ArrowsSpinIconDefaultDuotone, ArrowsSpinIconLight as ArrowsSpinIconLightDuotone, ArrowsSpinIconRegular as ArrowsSpinIconRegularDuotone, ArrowsSpinIconThin as ArrowsSpinIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsSpinIconLight as ArrowsSpinIconLightSharp, ArrowsSpinIconRegular as ArrowsSpinIconRegularSharp, ArrowsSpinIconSolid as ArrowsSpinIconSolidSharp, ArrowsSpinIconThin as ArrowsSpinIconThinSharp } from "../static/sharp/a.js";
import { ArrowsSpinIconLight as ArrowsSpinIconLightSharpDuotone, ArrowsSpinIconRegular as ArrowsSpinIconRegularSharpDuotone, ArrowsSpinIconSolid as ArrowsSpinIconSolidSharpDuotone, ArrowsSpinIconThin as ArrowsSpinIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsSpinIconLightClassic,
    "regular": ArrowsSpinIconRegularClassic,
    "solid": ArrowsSpinIconSolidClassic,
    "thin": ArrowsSpinIconThinClassic,
  },
  "duotone": {
    "default": ArrowsSpinIconDefaultDuotone,
    "light": ArrowsSpinIconLightDuotone,
    "regular": ArrowsSpinIconRegularDuotone,
    "thin": ArrowsSpinIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsSpinIconLightSharp,
    "regular": ArrowsSpinIconRegularSharp,
    "solid": ArrowsSpinIconSolidSharp,
    "thin": ArrowsSpinIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsSpinIconLightSharpDuotone,
    "regular": ArrowsSpinIconRegularSharpDuotone,
    "solid": ArrowsSpinIconSolidSharpDuotone,
    "thin": ArrowsSpinIconThinSharpDuotone,
  },
};

export const ArrowsSpinIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
