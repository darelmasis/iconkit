import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpToDottedLineIconLight as ArrowUpToDottedLineIconLightClassic, ArrowUpToDottedLineIconRegular as ArrowUpToDottedLineIconRegularClassic, ArrowUpToDottedLineIconSolid as ArrowUpToDottedLineIconSolidClassic, ArrowUpToDottedLineIconThin as ArrowUpToDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowUpToDottedLineIconDefault as ArrowUpToDottedLineIconDefaultDuotone, ArrowUpToDottedLineIconLight as ArrowUpToDottedLineIconLightDuotone, ArrowUpToDottedLineIconRegular as ArrowUpToDottedLineIconRegularDuotone, ArrowUpToDottedLineIconThin as ArrowUpToDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpToDottedLineIconLight as ArrowUpToDottedLineIconLightSharp, ArrowUpToDottedLineIconRegular as ArrowUpToDottedLineIconRegularSharp, ArrowUpToDottedLineIconSolid as ArrowUpToDottedLineIconSolidSharp, ArrowUpToDottedLineIconThin as ArrowUpToDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpToDottedLineIconLight as ArrowUpToDottedLineIconLightSharpDuotone, ArrowUpToDottedLineIconRegular as ArrowUpToDottedLineIconRegularSharpDuotone, ArrowUpToDottedLineIconSolid as ArrowUpToDottedLineIconSolidSharpDuotone, ArrowUpToDottedLineIconThin as ArrowUpToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpToDottedLineIconLightClassic,
    "regular": ArrowUpToDottedLineIconRegularClassic,
    "solid": ArrowUpToDottedLineIconSolidClassic,
    "thin": ArrowUpToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpToDottedLineIconDefaultDuotone,
    "light": ArrowUpToDottedLineIconLightDuotone,
    "regular": ArrowUpToDottedLineIconRegularDuotone,
    "thin": ArrowUpToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpToDottedLineIconLightSharp,
    "regular": ArrowUpToDottedLineIconRegularSharp,
    "solid": ArrowUpToDottedLineIconSolidSharp,
    "thin": ArrowUpToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpToDottedLineIconLightSharpDuotone,
    "regular": ArrowUpToDottedLineIconRegularSharpDuotone,
    "solid": ArrowUpToDottedLineIconSolidSharpDuotone,
    "thin": ArrowUpToDottedLineIconThinSharpDuotone,
  },
};

export const ArrowUpToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
