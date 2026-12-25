import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownArrowUpIconLight as ArrowDownArrowUpIconLightClassic, ArrowDownArrowUpIconRegular as ArrowDownArrowUpIconRegularClassic, ArrowDownArrowUpIconSolid as ArrowDownArrowUpIconSolidClassic, ArrowDownArrowUpIconThin as ArrowDownArrowUpIconThinClassic } from "../static/classic/a.js";
import { ArrowDownArrowUpIconDefault as ArrowDownArrowUpIconDefaultDuotone, ArrowDownArrowUpIconLight as ArrowDownArrowUpIconLightDuotone, ArrowDownArrowUpIconRegular as ArrowDownArrowUpIconRegularDuotone, ArrowDownArrowUpIconThin as ArrowDownArrowUpIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownArrowUpIconLight as ArrowDownArrowUpIconLightSharp, ArrowDownArrowUpIconRegular as ArrowDownArrowUpIconRegularSharp, ArrowDownArrowUpIconSolid as ArrowDownArrowUpIconSolidSharp, ArrowDownArrowUpIconThin as ArrowDownArrowUpIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownArrowUpIconLight as ArrowDownArrowUpIconLightSharpDuotone, ArrowDownArrowUpIconRegular as ArrowDownArrowUpIconRegularSharpDuotone, ArrowDownArrowUpIconSolid as ArrowDownArrowUpIconSolidSharpDuotone, ArrowDownArrowUpIconThin as ArrowDownArrowUpIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownArrowUpIconLightClassic,
    "regular": ArrowDownArrowUpIconRegularClassic,
    "solid": ArrowDownArrowUpIconSolidClassic,
    "thin": ArrowDownArrowUpIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownArrowUpIconDefaultDuotone,
    "light": ArrowDownArrowUpIconLightDuotone,
    "regular": ArrowDownArrowUpIconRegularDuotone,
    "thin": ArrowDownArrowUpIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownArrowUpIconLightSharp,
    "regular": ArrowDownArrowUpIconRegularSharp,
    "solid": ArrowDownArrowUpIconSolidSharp,
    "thin": ArrowDownArrowUpIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownArrowUpIconLightSharpDuotone,
    "regular": ArrowDownArrowUpIconRegularSharpDuotone,
    "solid": ArrowDownArrowUpIconSolidSharpDuotone,
    "thin": ArrowDownArrowUpIconThinSharpDuotone,
  },
};

export const ArrowDownArrowUpIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
