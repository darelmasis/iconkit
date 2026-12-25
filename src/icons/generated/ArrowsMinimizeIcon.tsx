import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsMinimizeIconLight as ArrowsMinimizeIconLightClassic, ArrowsMinimizeIconRegular as ArrowsMinimizeIconRegularClassic, ArrowsMinimizeIconSolid as ArrowsMinimizeIconSolidClassic, ArrowsMinimizeIconThin as ArrowsMinimizeIconThinClassic } from "../static/classic/a.js";
import { ArrowsMinimizeIconDefault as ArrowsMinimizeIconDefaultDuotone, ArrowsMinimizeIconLight as ArrowsMinimizeIconLightDuotone, ArrowsMinimizeIconRegular as ArrowsMinimizeIconRegularDuotone, ArrowsMinimizeIconThin as ArrowsMinimizeIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsMinimizeIconLight as ArrowsMinimizeIconLightSharp, ArrowsMinimizeIconRegular as ArrowsMinimizeIconRegularSharp, ArrowsMinimizeIconSolid as ArrowsMinimizeIconSolidSharp, ArrowsMinimizeIconThin as ArrowsMinimizeIconThinSharp } from "../static/sharp/a.js";
import { ArrowsMinimizeIconLight as ArrowsMinimizeIconLightSharpDuotone, ArrowsMinimizeIconRegular as ArrowsMinimizeIconRegularSharpDuotone, ArrowsMinimizeIconSolid as ArrowsMinimizeIconSolidSharpDuotone, ArrowsMinimizeIconThin as ArrowsMinimizeIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsMinimizeIconLightClassic,
    "regular": ArrowsMinimizeIconRegularClassic,
    "solid": ArrowsMinimizeIconSolidClassic,
    "thin": ArrowsMinimizeIconThinClassic,
  },
  "duotone": {
    "default": ArrowsMinimizeIconDefaultDuotone,
    "light": ArrowsMinimizeIconLightDuotone,
    "regular": ArrowsMinimizeIconRegularDuotone,
    "thin": ArrowsMinimizeIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsMinimizeIconLightSharp,
    "regular": ArrowsMinimizeIconRegularSharp,
    "solid": ArrowsMinimizeIconSolidSharp,
    "thin": ArrowsMinimizeIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsMinimizeIconLightSharpDuotone,
    "regular": ArrowsMinimizeIconRegularSharpDuotone,
    "solid": ArrowsMinimizeIconSolidSharpDuotone,
    "thin": ArrowsMinimizeIconThinSharpDuotone,
  },
};

export const ArrowsMinimizeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
