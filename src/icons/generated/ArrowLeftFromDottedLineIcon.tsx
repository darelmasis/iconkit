import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftFromDottedLineIconLight as ArrowLeftFromDottedLineIconLightClassic, ArrowLeftFromDottedLineIconRegular as ArrowLeftFromDottedLineIconRegularClassic, ArrowLeftFromDottedLineIconSolid as ArrowLeftFromDottedLineIconSolidClassic, ArrowLeftFromDottedLineIconThin as ArrowLeftFromDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftFromDottedLineIconDefault as ArrowLeftFromDottedLineIconDefaultDuotone, ArrowLeftFromDottedLineIconLight as ArrowLeftFromDottedLineIconLightDuotone, ArrowLeftFromDottedLineIconRegular as ArrowLeftFromDottedLineIconRegularDuotone, ArrowLeftFromDottedLineIconThin as ArrowLeftFromDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftFromDottedLineIconLight as ArrowLeftFromDottedLineIconLightSharp, ArrowLeftFromDottedLineIconRegular as ArrowLeftFromDottedLineIconRegularSharp, ArrowLeftFromDottedLineIconSolid as ArrowLeftFromDottedLineIconSolidSharp, ArrowLeftFromDottedLineIconThin as ArrowLeftFromDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftFromDottedLineIconLight as ArrowLeftFromDottedLineIconLightSharpDuotone, ArrowLeftFromDottedLineIconRegular as ArrowLeftFromDottedLineIconRegularSharpDuotone, ArrowLeftFromDottedLineIconSolid as ArrowLeftFromDottedLineIconSolidSharpDuotone, ArrowLeftFromDottedLineIconThin as ArrowLeftFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftFromDottedLineIconLightClassic,
    "regular": ArrowLeftFromDottedLineIconRegularClassic,
    "solid": ArrowLeftFromDottedLineIconSolidClassic,
    "thin": ArrowLeftFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftFromDottedLineIconDefaultDuotone,
    "light": ArrowLeftFromDottedLineIconLightDuotone,
    "regular": ArrowLeftFromDottedLineIconRegularDuotone,
    "thin": ArrowLeftFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftFromDottedLineIconLightSharp,
    "regular": ArrowLeftFromDottedLineIconRegularSharp,
    "solid": ArrowLeftFromDottedLineIconSolidSharp,
    "thin": ArrowLeftFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftFromDottedLineIconLightSharpDuotone,
    "regular": ArrowLeftFromDottedLineIconRegularSharpDuotone,
    "solid": ArrowLeftFromDottedLineIconSolidSharpDuotone,
    "thin": ArrowLeftFromDottedLineIconThinSharpDuotone,
  },
};

export const ArrowLeftFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
