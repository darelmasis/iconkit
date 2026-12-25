import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowSquareRightIconLight as ArrowSquareRightIconLightClassic, ArrowSquareRightIconRegular as ArrowSquareRightIconRegularClassic, ArrowSquareRightIconSolid as ArrowSquareRightIconSolidClassic, ArrowSquareRightIconThin as ArrowSquareRightIconThinClassic } from "../static/classic/a.js";
import { ArrowSquareRightIconDefault as ArrowSquareRightIconDefaultDuotone, ArrowSquareRightIconLight as ArrowSquareRightIconLightDuotone, ArrowSquareRightIconRegular as ArrowSquareRightIconRegularDuotone, ArrowSquareRightIconThin as ArrowSquareRightIconThinDuotone } from "../static/duotone/a.js";
import { ArrowSquareRightIconLight as ArrowSquareRightIconLightSharp, ArrowSquareRightIconRegular as ArrowSquareRightIconRegularSharp, ArrowSquareRightIconSolid as ArrowSquareRightIconSolidSharp, ArrowSquareRightIconThin as ArrowSquareRightIconThinSharp } from "../static/sharp/a.js";
import { ArrowSquareRightIconLight as ArrowSquareRightIconLightSharpDuotone, ArrowSquareRightIconRegular as ArrowSquareRightIconRegularSharpDuotone, ArrowSquareRightIconSolid as ArrowSquareRightIconSolidSharpDuotone, ArrowSquareRightIconThin as ArrowSquareRightIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowSquareRightIconLightClassic,
    "regular": ArrowSquareRightIconRegularClassic,
    "solid": ArrowSquareRightIconSolidClassic,
    "thin": ArrowSquareRightIconThinClassic,
  },
  "duotone": {
    "default": ArrowSquareRightIconDefaultDuotone,
    "light": ArrowSquareRightIconLightDuotone,
    "regular": ArrowSquareRightIconRegularDuotone,
    "thin": ArrowSquareRightIconThinDuotone,
  },
  "sharp": {
    "light": ArrowSquareRightIconLightSharp,
    "regular": ArrowSquareRightIconRegularSharp,
    "solid": ArrowSquareRightIconSolidSharp,
    "thin": ArrowSquareRightIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowSquareRightIconLightSharpDuotone,
    "regular": ArrowSquareRightIconRegularSharpDuotone,
    "solid": ArrowSquareRightIconSolidSharpDuotone,
    "thin": ArrowSquareRightIconThinSharpDuotone,
  },
};

export const ArrowSquareRightIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
