import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownToDottedLineIconLight as ArrowDownToDottedLineIconLightClassic, ArrowDownToDottedLineIconRegular as ArrowDownToDottedLineIconRegularClassic, ArrowDownToDottedLineIconSolid as ArrowDownToDottedLineIconSolidClassic, ArrowDownToDottedLineIconThin as ArrowDownToDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowDownToDottedLineIconDefault as ArrowDownToDottedLineIconDefaultDuotone, ArrowDownToDottedLineIconLight as ArrowDownToDottedLineIconLightDuotone, ArrowDownToDottedLineIconRegular as ArrowDownToDottedLineIconRegularDuotone, ArrowDownToDottedLineIconThin as ArrowDownToDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownToDottedLineIconLight as ArrowDownToDottedLineIconLightSharp, ArrowDownToDottedLineIconRegular as ArrowDownToDottedLineIconRegularSharp, ArrowDownToDottedLineIconSolid as ArrowDownToDottedLineIconSolidSharp, ArrowDownToDottedLineIconThin as ArrowDownToDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownToDottedLineIconLight as ArrowDownToDottedLineIconLightSharpDuotone, ArrowDownToDottedLineIconRegular as ArrowDownToDottedLineIconRegularSharpDuotone, ArrowDownToDottedLineIconSolid as ArrowDownToDottedLineIconSolidSharpDuotone, ArrowDownToDottedLineIconThin as ArrowDownToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownToDottedLineIconLightClassic,
    "regular": ArrowDownToDottedLineIconRegularClassic,
    "solid": ArrowDownToDottedLineIconSolidClassic,
    "thin": ArrowDownToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownToDottedLineIconDefaultDuotone,
    "light": ArrowDownToDottedLineIconLightDuotone,
    "regular": ArrowDownToDottedLineIconRegularDuotone,
    "thin": ArrowDownToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownToDottedLineIconLightSharp,
    "regular": ArrowDownToDottedLineIconRegularSharp,
    "solid": ArrowDownToDottedLineIconSolidSharp,
    "thin": ArrowDownToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownToDottedLineIconLightSharpDuotone,
    "regular": ArrowDownToDottedLineIconRegularSharpDuotone,
    "solid": ArrowDownToDottedLineIconSolidSharpDuotone,
    "thin": ArrowDownToDottedLineIconThinSharpDuotone,
  },
};

export const ArrowDownToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
