import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightToDottedLineIconLight as ArrowRightToDottedLineIconLightClassic, ArrowRightToDottedLineIconRegular as ArrowRightToDottedLineIconRegularClassic, ArrowRightToDottedLineIconSolid as ArrowRightToDottedLineIconSolidClassic, ArrowRightToDottedLineIconThin as ArrowRightToDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowRightToDottedLineIconDefault as ArrowRightToDottedLineIconDefaultDuotone, ArrowRightToDottedLineIconLight as ArrowRightToDottedLineIconLightDuotone, ArrowRightToDottedLineIconRegular as ArrowRightToDottedLineIconRegularDuotone, ArrowRightToDottedLineIconThin as ArrowRightToDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightToDottedLineIconLight as ArrowRightToDottedLineIconLightSharp, ArrowRightToDottedLineIconRegular as ArrowRightToDottedLineIconRegularSharp, ArrowRightToDottedLineIconSolid as ArrowRightToDottedLineIconSolidSharp, ArrowRightToDottedLineIconThin as ArrowRightToDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightToDottedLineIconLight as ArrowRightToDottedLineIconLightSharpDuotone, ArrowRightToDottedLineIconRegular as ArrowRightToDottedLineIconRegularSharpDuotone, ArrowRightToDottedLineIconSolid as ArrowRightToDottedLineIconSolidSharpDuotone, ArrowRightToDottedLineIconThin as ArrowRightToDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightToDottedLineIconLightClassic,
    "regular": ArrowRightToDottedLineIconRegularClassic,
    "solid": ArrowRightToDottedLineIconSolidClassic,
    "thin": ArrowRightToDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightToDottedLineIconDefaultDuotone,
    "light": ArrowRightToDottedLineIconLightDuotone,
    "regular": ArrowRightToDottedLineIconRegularDuotone,
    "thin": ArrowRightToDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightToDottedLineIconLightSharp,
    "regular": ArrowRightToDottedLineIconRegularSharp,
    "solid": ArrowRightToDottedLineIconSolidSharp,
    "thin": ArrowRightToDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightToDottedLineIconLightSharpDuotone,
    "regular": ArrowRightToDottedLineIconRegularSharpDuotone,
    "solid": ArrowRightToDottedLineIconSolidSharpDuotone,
    "thin": ArrowRightToDottedLineIconThinSharpDuotone,
  },
};

export const ArrowRightToDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
