import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsFromDottedLineIconLight as ArrowsFromDottedLineIconLightClassic, ArrowsFromDottedLineIconRegular as ArrowsFromDottedLineIconRegularClassic, ArrowsFromDottedLineIconSolid as ArrowsFromDottedLineIconSolidClassic, ArrowsFromDottedLineIconThin as ArrowsFromDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowsFromDottedLineIconDefault as ArrowsFromDottedLineIconDefaultDuotone, ArrowsFromDottedLineIconLight as ArrowsFromDottedLineIconLightDuotone, ArrowsFromDottedLineIconRegular as ArrowsFromDottedLineIconRegularDuotone, ArrowsFromDottedLineIconThin as ArrowsFromDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsFromDottedLineIconLight as ArrowsFromDottedLineIconLightSharp, ArrowsFromDottedLineIconRegular as ArrowsFromDottedLineIconRegularSharp, ArrowsFromDottedLineIconSolid as ArrowsFromDottedLineIconSolidSharp, ArrowsFromDottedLineIconThin as ArrowsFromDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowsFromDottedLineIconLight as ArrowsFromDottedLineIconLightSharpDuotone, ArrowsFromDottedLineIconRegular as ArrowsFromDottedLineIconRegularSharpDuotone, ArrowsFromDottedLineIconSolid as ArrowsFromDottedLineIconSolidSharpDuotone, ArrowsFromDottedLineIconThin as ArrowsFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsFromDottedLineIconLightClassic,
    "regular": ArrowsFromDottedLineIconRegularClassic,
    "solid": ArrowsFromDottedLineIconSolidClassic,
    "thin": ArrowsFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowsFromDottedLineIconDefaultDuotone,
    "light": ArrowsFromDottedLineIconLightDuotone,
    "regular": ArrowsFromDottedLineIconRegularDuotone,
    "thin": ArrowsFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsFromDottedLineIconLightSharp,
    "regular": ArrowsFromDottedLineIconRegularSharp,
    "solid": ArrowsFromDottedLineIconSolidSharp,
    "thin": ArrowsFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsFromDottedLineIconLightSharpDuotone,
    "regular": ArrowsFromDottedLineIconRegularSharpDuotone,
    "solid": ArrowsFromDottedLineIconSolidSharpDuotone,
    "thin": ArrowsFromDottedLineIconThinSharpDuotone,
  },
};

export const ArrowsFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
