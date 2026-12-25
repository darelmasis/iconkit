import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpFromDottedLineIconLight as ArrowUpFromDottedLineIconLightClassic, ArrowUpFromDottedLineIconRegular as ArrowUpFromDottedLineIconRegularClassic, ArrowUpFromDottedLineIconSolid as ArrowUpFromDottedLineIconSolidClassic, ArrowUpFromDottedLineIconThin as ArrowUpFromDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowUpFromDottedLineIconDefault as ArrowUpFromDottedLineIconDefaultDuotone, ArrowUpFromDottedLineIconLight as ArrowUpFromDottedLineIconLightDuotone, ArrowUpFromDottedLineIconRegular as ArrowUpFromDottedLineIconRegularDuotone, ArrowUpFromDottedLineIconThin as ArrowUpFromDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpFromDottedLineIconLight as ArrowUpFromDottedLineIconLightSharp, ArrowUpFromDottedLineIconRegular as ArrowUpFromDottedLineIconRegularSharp, ArrowUpFromDottedLineIconSolid as ArrowUpFromDottedLineIconSolidSharp, ArrowUpFromDottedLineIconThin as ArrowUpFromDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpFromDottedLineIconLight as ArrowUpFromDottedLineIconLightSharpDuotone, ArrowUpFromDottedLineIconRegular as ArrowUpFromDottedLineIconRegularSharpDuotone, ArrowUpFromDottedLineIconSolid as ArrowUpFromDottedLineIconSolidSharpDuotone, ArrowUpFromDottedLineIconThin as ArrowUpFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpFromDottedLineIconLightClassic,
    "regular": ArrowUpFromDottedLineIconRegularClassic,
    "solid": ArrowUpFromDottedLineIconSolidClassic,
    "thin": ArrowUpFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpFromDottedLineIconDefaultDuotone,
    "light": ArrowUpFromDottedLineIconLightDuotone,
    "regular": ArrowUpFromDottedLineIconRegularDuotone,
    "thin": ArrowUpFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpFromDottedLineIconLightSharp,
    "regular": ArrowUpFromDottedLineIconRegularSharp,
    "solid": ArrowUpFromDottedLineIconSolidSharp,
    "thin": ArrowUpFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpFromDottedLineIconLightSharpDuotone,
    "regular": ArrowUpFromDottedLineIconRegularSharpDuotone,
    "solid": ArrowUpFromDottedLineIconSolidSharpDuotone,
    "thin": ArrowUpFromDottedLineIconThinSharpDuotone,
  },
};

export const ArrowUpFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
