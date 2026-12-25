import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowSquareUpIconLight as ArrowSquareUpIconLightClassic, ArrowSquareUpIconRegular as ArrowSquareUpIconRegularClassic, ArrowSquareUpIconSolid as ArrowSquareUpIconSolidClassic, ArrowSquareUpIconThin as ArrowSquareUpIconThinClassic } from "../static/classic/a.js";
import { ArrowSquareUpIconDefault as ArrowSquareUpIconDefaultDuotone, ArrowSquareUpIconLight as ArrowSquareUpIconLightDuotone, ArrowSquareUpIconRegular as ArrowSquareUpIconRegularDuotone, ArrowSquareUpIconThin as ArrowSquareUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowSquareUpIconLight as ArrowSquareUpIconLightSharp, ArrowSquareUpIconRegular as ArrowSquareUpIconRegularSharp, ArrowSquareUpIconSolid as ArrowSquareUpIconSolidSharp, ArrowSquareUpIconThin as ArrowSquareUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowSquareUpIconLight as ArrowSquareUpIconLightSharpDuotone, ArrowSquareUpIconRegular as ArrowSquareUpIconRegularSharpDuotone, ArrowSquareUpIconSolid as ArrowSquareUpIconSolidSharpDuotone, ArrowSquareUpIconThin as ArrowSquareUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowSquareUpIconLightClassic,
    "regular": ArrowSquareUpIconRegularClassic,
    "solid": ArrowSquareUpIconSolidClassic,
    "thin": ArrowSquareUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowSquareUpIconDefaultDuotone,
    "light": ArrowSquareUpIconLightDuotone,
    "regular": ArrowSquareUpIconRegularDuotone,
    "thin": ArrowSquareUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowSquareUpIconLightSharp,
    "regular": ArrowSquareUpIconRegularSharp,
    "solid": ArrowSquareUpIconSolidSharp,
    "thin": ArrowSquareUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowSquareUpIconLightSharpDuotone,
    "regular": ArrowSquareUpIconRegularSharpDuotone,
    "solid": ArrowSquareUpIconSolidSharpDuotone,
    "thin": ArrowSquareUpIconThinSharpDuotone,
  },
};

export const ArrowSquareUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
