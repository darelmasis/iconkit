import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowLeftToDottedLineIconLight as ArrowLeftToDottedLineIconLightClassic, ArrowLeftToDottedLineIconRegular as ArrowLeftToDottedLineIconRegularClassic, ArrowLeftToDottedLineIconSolid as ArrowLeftToDottedLineIconSolidClassic, ArrowLeftToDottedLineIconThin as ArrowLeftToDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowLeftToDottedLineIconDefault as ArrowLeftToDottedLineIconDefaultDuotone, ArrowLeftToDottedLineIconLight as ArrowLeftToDottedLineIconLightDuotone, ArrowLeftToDottedLineIconRegular as ArrowLeftToDottedLineIconRegularDuotone, ArrowLeftToDottedLineIconThin as ArrowLeftToDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowLeftToDottedLineIconLight as ArrowLeftToDottedLineIconLightSharp, ArrowLeftToDottedLineIconRegular as ArrowLeftToDottedLineIconRegularSharp, ArrowLeftToDottedLineIconSolid as ArrowLeftToDottedLineIconSolidSharp, ArrowLeftToDottedLineIconThin as ArrowLeftToDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowLeftToDottedLineIconLight as ArrowLeftToDottedLineIconLightSharpDuotone, ArrowLeftToDottedLineIconRegular as ArrowLeftToDottedLineIconRegularSharpDuotone, ArrowLeftToDottedLineIconSolid as ArrowLeftToDottedLineIconSolidSharpDuotone, ArrowLeftToDottedLineIconThin as ArrowLeftToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowLeftToDottedLineIconLightClassic,
    "regular": ArrowLeftToDottedLineIconRegularClassic,
    "solid": ArrowLeftToDottedLineIconSolidClassic,
    "thin": ArrowLeftToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowLeftToDottedLineIconDefaultDuotone,
    "light": ArrowLeftToDottedLineIconLightDuotone,
    "regular": ArrowLeftToDottedLineIconRegularDuotone,
    "thin": ArrowLeftToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowLeftToDottedLineIconLightSharp,
    "regular": ArrowLeftToDottedLineIconRegularSharp,
    "solid": ArrowLeftToDottedLineIconSolidSharp,
    "thin": ArrowLeftToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowLeftToDottedLineIconLightSharpDuotone,
    "regular": ArrowLeftToDottedLineIconRegularSharpDuotone,
    "solid": ArrowLeftToDottedLineIconSolidSharpDuotone,
    "thin": ArrowLeftToDottedLineIconThinSharpDuotone,
  },
};

export const ArrowLeftToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
