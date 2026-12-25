import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowRightFromDottedLineIconLight as ArrowRightFromDottedLineIconLightClassic, ArrowRightFromDottedLineIconRegular as ArrowRightFromDottedLineIconRegularClassic, ArrowRightFromDottedLineIconSolid as ArrowRightFromDottedLineIconSolidClassic, ArrowRightFromDottedLineIconThin as ArrowRightFromDottedLineIconThinClassic } from "../static/classic/a.js";
import { ArrowRightFromDottedLineIconDefault as ArrowRightFromDottedLineIconDefaultDuotone, ArrowRightFromDottedLineIconLight as ArrowRightFromDottedLineIconLightDuotone, ArrowRightFromDottedLineIconRegular as ArrowRightFromDottedLineIconRegularDuotone, ArrowRightFromDottedLineIconThin as ArrowRightFromDottedLineIconThinDuotone } from "../static/duotone/a.js";
import { ArrowRightFromDottedLineIconLight as ArrowRightFromDottedLineIconLightSharp, ArrowRightFromDottedLineIconRegular as ArrowRightFromDottedLineIconRegularSharp, ArrowRightFromDottedLineIconSolid as ArrowRightFromDottedLineIconSolidSharp, ArrowRightFromDottedLineIconThin as ArrowRightFromDottedLineIconThinSharp } from "../static/sharp/a.js";
import { ArrowRightFromDottedLineIconLight as ArrowRightFromDottedLineIconLightSharpDuotone, ArrowRightFromDottedLineIconRegular as ArrowRightFromDottedLineIconRegularSharpDuotone, ArrowRightFromDottedLineIconSolid as ArrowRightFromDottedLineIconSolidSharpDuotone, ArrowRightFromDottedLineIconThin as ArrowRightFromDottedLineIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowRightFromDottedLineIconLightClassic,
    "regular": ArrowRightFromDottedLineIconRegularClassic,
    "solid": ArrowRightFromDottedLineIconSolidClassic,
    "thin": ArrowRightFromDottedLineIconThinClassic,
  },
  "duotone": {
    "default": ArrowRightFromDottedLineIconDefaultDuotone,
    "light": ArrowRightFromDottedLineIconLightDuotone,
    "regular": ArrowRightFromDottedLineIconRegularDuotone,
    "thin": ArrowRightFromDottedLineIconThinDuotone,
  },
  "sharp": {
    "light": ArrowRightFromDottedLineIconLightSharp,
    "regular": ArrowRightFromDottedLineIconRegularSharp,
    "solid": ArrowRightFromDottedLineIconSolidSharp,
    "thin": ArrowRightFromDottedLineIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowRightFromDottedLineIconLightSharpDuotone,
    "regular": ArrowRightFromDottedLineIconRegularSharpDuotone,
    "solid": ArrowRightFromDottedLineIconSolidSharpDuotone,
    "thin": ArrowRightFromDottedLineIconThinSharpDuotone,
  },
};

export const ArrowRightFromDottedLineIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
