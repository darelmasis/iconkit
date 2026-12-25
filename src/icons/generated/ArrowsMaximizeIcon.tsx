import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsMaximizeIconLight as ArrowsMaximizeIconLightClassic, ArrowsMaximizeIconRegular as ArrowsMaximizeIconRegularClassic, ArrowsMaximizeIconSolid as ArrowsMaximizeIconSolidClassic, ArrowsMaximizeIconThin as ArrowsMaximizeIconThinClassic } from "../static/classic/a.js";
import { ArrowsMaximizeIconDefault as ArrowsMaximizeIconDefaultDuotone, ArrowsMaximizeIconLight as ArrowsMaximizeIconLightDuotone, ArrowsMaximizeIconRegular as ArrowsMaximizeIconRegularDuotone, ArrowsMaximizeIconThin as ArrowsMaximizeIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsMaximizeIconLight as ArrowsMaximizeIconLightSharp, ArrowsMaximizeIconRegular as ArrowsMaximizeIconRegularSharp, ArrowsMaximizeIconSolid as ArrowsMaximizeIconSolidSharp, ArrowsMaximizeIconThin as ArrowsMaximizeIconThinSharp } from "../static/sharp/a.js";
import { ArrowsMaximizeIconLight as ArrowsMaximizeIconLightSharpDuotone, ArrowsMaximizeIconRegular as ArrowsMaximizeIconRegularSharpDuotone, ArrowsMaximizeIconSolid as ArrowsMaximizeIconSolidSharpDuotone, ArrowsMaximizeIconThin as ArrowsMaximizeIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsMaximizeIconLightClassic,
    "regular": ArrowsMaximizeIconRegularClassic,
    "solid": ArrowsMaximizeIconSolidClassic,
    "thin": ArrowsMaximizeIconThinClassic,
  },
  "duotone": {
    "default": ArrowsMaximizeIconDefaultDuotone,
    "light": ArrowsMaximizeIconLightDuotone,
    "regular": ArrowsMaximizeIconRegularDuotone,
    "thin": ArrowsMaximizeIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsMaximizeIconLightSharp,
    "regular": ArrowsMaximizeIconRegularSharp,
    "solid": ArrowsMaximizeIconSolidSharp,
    "thin": ArrowsMaximizeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsMaximizeIconLightSharpDuotone,
    "regular": ArrowsMaximizeIconRegularSharpDuotone,
    "solid": ArrowsMaximizeIconSolidSharpDuotone,
    "thin": ArrowsMaximizeIconThinSharpDuotone,
  },
};

export const ArrowsMaximizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
