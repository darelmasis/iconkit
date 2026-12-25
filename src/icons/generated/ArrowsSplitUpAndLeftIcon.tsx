import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowsSplitUpAndLeftIconLight as ArrowsSplitUpAndLeftIconLightClassic, ArrowsSplitUpAndLeftIconRegular as ArrowsSplitUpAndLeftIconRegularClassic, ArrowsSplitUpAndLeftIconSolid as ArrowsSplitUpAndLeftIconSolidClassic, ArrowsSplitUpAndLeftIconThin as ArrowsSplitUpAndLeftIconThinClassic } from "../static/classic/a.js";
import { ArrowsSplitUpAndLeftIconDefault as ArrowsSplitUpAndLeftIconDefaultDuotone, ArrowsSplitUpAndLeftIconLight as ArrowsSplitUpAndLeftIconLightDuotone, ArrowsSplitUpAndLeftIconRegular as ArrowsSplitUpAndLeftIconRegularDuotone, ArrowsSplitUpAndLeftIconThin as ArrowsSplitUpAndLeftIconThinDuotone } from "../static/duotone/a.js";
import { ArrowsSplitUpAndLeftIconLight as ArrowsSplitUpAndLeftIconLightSharp, ArrowsSplitUpAndLeftIconRegular as ArrowsSplitUpAndLeftIconRegularSharp, ArrowsSplitUpAndLeftIconSolid as ArrowsSplitUpAndLeftIconSolidSharp, ArrowsSplitUpAndLeftIconThin as ArrowsSplitUpAndLeftIconThinSharp } from "../static/sharp/a.js";
import { ArrowsSplitUpAndLeftIconLight as ArrowsSplitUpAndLeftIconLightSharpDuotone, ArrowsSplitUpAndLeftIconRegular as ArrowsSplitUpAndLeftIconRegularSharpDuotone, ArrowsSplitUpAndLeftIconSolid as ArrowsSplitUpAndLeftIconSolidSharpDuotone, ArrowsSplitUpAndLeftIconThin as ArrowsSplitUpAndLeftIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowsSplitUpAndLeftIconLightClassic,
    "regular": ArrowsSplitUpAndLeftIconRegularClassic,
    "solid": ArrowsSplitUpAndLeftIconSolidClassic,
    "thin": ArrowsSplitUpAndLeftIconThinClassic,
  },
  "duotone": {
    "default": ArrowsSplitUpAndLeftIconDefaultDuotone,
    "light": ArrowsSplitUpAndLeftIconLightDuotone,
    "regular": ArrowsSplitUpAndLeftIconRegularDuotone,
    "thin": ArrowsSplitUpAndLeftIconThinDuotone,
  },
  "sharp": {
    "light": ArrowsSplitUpAndLeftIconLightSharp,
    "regular": ArrowsSplitUpAndLeftIconRegularSharp,
    "solid": ArrowsSplitUpAndLeftIconSolidSharp,
    "thin": ArrowsSplitUpAndLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowsSplitUpAndLeftIconLightSharpDuotone,
    "regular": ArrowsSplitUpAndLeftIconRegularSharpDuotone,
    "solid": ArrowsSplitUpAndLeftIconSolidSharpDuotone,
    "thin": ArrowsSplitUpAndLeftIconThinSharpDuotone,
  },
};

export const ArrowsSplitUpAndLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
