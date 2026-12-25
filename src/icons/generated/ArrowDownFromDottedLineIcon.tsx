import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownFromDottedLineIconLight as ArrowDownFromDottedLineIconLightClassic, ArrowDownFromDottedLineIconRegular as ArrowDownFromDottedLineIconRegularClassic, ArrowDownFromDottedLineIconSolid as ArrowDownFromDottedLineIconSolidClassic, ArrowDownFromDottedLineIconThin as ArrowDownFromDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowDownFromDottedLineIconDefault as ArrowDownFromDottedLineIconDefaultDuotone, ArrowDownFromDottedLineIconLight as ArrowDownFromDottedLineIconLightDuotone, ArrowDownFromDottedLineIconRegular as ArrowDownFromDottedLineIconRegularDuotone, ArrowDownFromDottedLineIconThin as ArrowDownFromDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownFromDottedLineIconLight as ArrowDownFromDottedLineIconLightSharp, ArrowDownFromDottedLineIconRegular as ArrowDownFromDottedLineIconRegularSharp, ArrowDownFromDottedLineIconSolid as ArrowDownFromDottedLineIconSolidSharp, ArrowDownFromDottedLineIconThin as ArrowDownFromDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownFromDottedLineIconLight as ArrowDownFromDottedLineIconLightSharpDuotone, ArrowDownFromDottedLineIconRegular as ArrowDownFromDottedLineIconRegularSharpDuotone, ArrowDownFromDottedLineIconSolid as ArrowDownFromDottedLineIconSolidSharpDuotone, ArrowDownFromDottedLineIconThin as ArrowDownFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownFromDottedLineIconLightClassic,
    "regular": ArrowDownFromDottedLineIconRegularClassic,
    "solid": ArrowDownFromDottedLineIconSolidClassic,
    "thin": ArrowDownFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownFromDottedLineIconDefaultDuotone,
    "light": ArrowDownFromDottedLineIconLightDuotone,
    "regular": ArrowDownFromDottedLineIconRegularDuotone,
    "thin": ArrowDownFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownFromDottedLineIconLightSharp,
    "regular": ArrowDownFromDottedLineIconRegularSharp,
    "solid": ArrowDownFromDottedLineIconSolidSharp,
    "thin": ArrowDownFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownFromDottedLineIconLightSharpDuotone,
    "regular": ArrowDownFromDottedLineIconRegularSharpDuotone,
    "solid": ArrowDownFromDottedLineIconSolidSharpDuotone,
    "thin": ArrowDownFromDottedLineIconThinSharpDuotone,
  },
};

export const ArrowDownFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
