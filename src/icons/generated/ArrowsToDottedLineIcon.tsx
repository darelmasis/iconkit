import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsToDottedLineIconLight as ArrowsToDottedLineIconLightClassic, ArrowsToDottedLineIconRegular as ArrowsToDottedLineIconRegularClassic, ArrowsToDottedLineIconSolid as ArrowsToDottedLineIconSolidClassic, ArrowsToDottedLineIconThin as ArrowsToDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowsToDottedLineIconDefault as ArrowsToDottedLineIconDefaultDuotone, ArrowsToDottedLineIconLight as ArrowsToDottedLineIconLightDuotone, ArrowsToDottedLineIconRegular as ArrowsToDottedLineIconRegularDuotone, ArrowsToDottedLineIconThin as ArrowsToDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsToDottedLineIconLight as ArrowsToDottedLineIconLightSharp, ArrowsToDottedLineIconRegular as ArrowsToDottedLineIconRegularSharp, ArrowsToDottedLineIconSolid as ArrowsToDottedLineIconSolidSharp, ArrowsToDottedLineIconThin as ArrowsToDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowsToDottedLineIconLight as ArrowsToDottedLineIconLightSharpDuotone, ArrowsToDottedLineIconRegular as ArrowsToDottedLineIconRegularSharpDuotone, ArrowsToDottedLineIconSolid as ArrowsToDottedLineIconSolidSharpDuotone, ArrowsToDottedLineIconThin as ArrowsToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsToDottedLineIconLightClassic,
    "regular": ArrowsToDottedLineIconRegularClassic,
    "solid": ArrowsToDottedLineIconSolidClassic,
    "thin": ArrowsToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowsToDottedLineIconDefaultDuotone,
    "light": ArrowsToDottedLineIconLightDuotone,
    "regular": ArrowsToDottedLineIconRegularDuotone,
    "thin": ArrowsToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsToDottedLineIconLightSharp,
    "regular": ArrowsToDottedLineIconRegularSharp,
    "solid": ArrowsToDottedLineIconSolidSharp,
    "thin": ArrowsToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsToDottedLineIconLightSharpDuotone,
    "regular": ArrowsToDottedLineIconRegularSharpDuotone,
    "solid": ArrowsToDottedLineIconSolidSharpDuotone,
    "thin": ArrowsToDottedLineIconThinSharpDuotone,
  },
};

export const ArrowsToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
