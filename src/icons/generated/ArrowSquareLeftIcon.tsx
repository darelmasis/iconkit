import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowSquareLeftIconLight as ArrowSquareLeftIconLightClassic, ArrowSquareLeftIconRegular as ArrowSquareLeftIconRegularClassic, ArrowSquareLeftIconSolid as ArrowSquareLeftIconSolidClassic, ArrowSquareLeftIconThin as ArrowSquareLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowSquareLeftIconDefault as ArrowSquareLeftIconDefaultDuotone, ArrowSquareLeftIconLight as ArrowSquareLeftIconLightDuotone, ArrowSquareLeftIconRegular as ArrowSquareLeftIconRegularDuotone, ArrowSquareLeftIconThin as ArrowSquareLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowSquareLeftIconLight as ArrowSquareLeftIconLightSharp, ArrowSquareLeftIconRegular as ArrowSquareLeftIconRegularSharp, ArrowSquareLeftIconSolid as ArrowSquareLeftIconSolidSharp, ArrowSquareLeftIconThin as ArrowSquareLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowSquareLeftIconLight as ArrowSquareLeftIconLightSharpDuotone, ArrowSquareLeftIconRegular as ArrowSquareLeftIconRegularSharpDuotone, ArrowSquareLeftIconSolid as ArrowSquareLeftIconSolidSharpDuotone, ArrowSquareLeftIconThin as ArrowSquareLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowSquareLeftIconLightClassic,
    "regular": ArrowSquareLeftIconRegularClassic,
    "solid": ArrowSquareLeftIconSolidClassic,
    "thin": ArrowSquareLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowSquareLeftIconDefaultDuotone,
    "light": ArrowSquareLeftIconLightDuotone,
    "regular": ArrowSquareLeftIconRegularDuotone,
    "thin": ArrowSquareLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowSquareLeftIconLightSharp,
    "regular": ArrowSquareLeftIconRegularSharp,
    "solid": ArrowSquareLeftIconSolidSharp,
    "thin": ArrowSquareLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowSquareLeftIconLightSharpDuotone,
    "regular": ArrowSquareLeftIconRegularSharpDuotone,
    "solid": ArrowSquareLeftIconSolidSharpDuotone,
    "thin": ArrowSquareLeftIconThinSharpDuotone,
  },
};

export const ArrowSquareLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
