import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsUpToLineIconLight as ArrowsUpToLineIconLightClassic, ArrowsUpToLineIconRegular as ArrowsUpToLineIconRegularClassic, ArrowsUpToLineIconSolid as ArrowsUpToLineIconSolidClassic, ArrowsUpToLineIconThin as ArrowsUpToLineIconThinClassic } from "../static/classic/a.js";
import { ArrowsUpToLineIconDefault as ArrowsUpToLineIconDefaultDuotone, ArrowsUpToLineIconLight as ArrowsUpToLineIconLightDuotone, ArrowsUpToLineIconRegular as ArrowsUpToLineIconRegularDuotone, ArrowsUpToLineIconThin as ArrowsUpToLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsUpToLineIconLight as ArrowsUpToLineIconLightSharp, ArrowsUpToLineIconRegular as ArrowsUpToLineIconRegularSharp, ArrowsUpToLineIconSolid as ArrowsUpToLineIconSolidSharp, ArrowsUpToLineIconThin as ArrowsUpToLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowsUpToLineIconLight as ArrowsUpToLineIconLightSharpDuotone, ArrowsUpToLineIconRegular as ArrowsUpToLineIconRegularSharpDuotone, ArrowsUpToLineIconSolid as ArrowsUpToLineIconSolidSharpDuotone, ArrowsUpToLineIconThin as ArrowsUpToLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsUpToLineIconLightClassic,
    "regular": ArrowsUpToLineIconRegularClassic,
    "solid": ArrowsUpToLineIconSolidClassic,
    "thin": ArrowsUpToLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowsUpToLineIconDefaultDuotone,
    "light": ArrowsUpToLineIconLightDuotone,
    "regular": ArrowsUpToLineIconRegularDuotone,
    "thin": ArrowsUpToLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsUpToLineIconLightSharp,
    "regular": ArrowsUpToLineIconRegularSharp,
    "solid": ArrowsUpToLineIconSolidSharp,
    "thin": ArrowsUpToLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsUpToLineIconLightSharpDuotone,
    "regular": ArrowsUpToLineIconRegularSharpDuotone,
    "solid": ArrowsUpToLineIconSolidSharpDuotone,
    "thin": ArrowsUpToLineIconThinSharpDuotone,
  },
};

export const ArrowsUpToLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
