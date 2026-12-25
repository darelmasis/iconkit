import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowDownLeftAndArrowUpRightToCenterIconLight as ArrowDownLeftAndArrowUpRightToCenterIconLightClassic, ArrowDownLeftAndArrowUpRightToCenterIconRegular as ArrowDownLeftAndArrowUpRightToCenterIconRegularClassic, ArrowDownLeftAndArrowUpRightToCenterIconSolid as ArrowDownLeftAndArrowUpRightToCenterIconSolidClassic, ArrowDownLeftAndArrowUpRightToCenterIconThin as ArrowDownLeftAndArrowUpRightToCenterIconThinClassic } from "../static/classic/a.js";
import { ArrowDownLeftAndArrowUpRightToCenterIconDefault as ArrowDownLeftAndArrowUpRightToCenterIconDefaultDuotone, ArrowDownLeftAndArrowUpRightToCenterIconLight as ArrowDownLeftAndArrowUpRightToCenterIconLightDuotone, ArrowDownLeftAndArrowUpRightToCenterIconRegular as ArrowDownLeftAndArrowUpRightToCenterIconRegularDuotone, ArrowDownLeftAndArrowUpRightToCenterIconThin as ArrowDownLeftAndArrowUpRightToCenterIconThinDuotone } from "../static/duotone/a.js";
import { ArrowDownLeftAndArrowUpRightToCenterIconLight as ArrowDownLeftAndArrowUpRightToCenterIconLightSharp, ArrowDownLeftAndArrowUpRightToCenterIconRegular as ArrowDownLeftAndArrowUpRightToCenterIconRegularSharp, ArrowDownLeftAndArrowUpRightToCenterIconSolid as ArrowDownLeftAndArrowUpRightToCenterIconSolidSharp, ArrowDownLeftAndArrowUpRightToCenterIconThin as ArrowDownLeftAndArrowUpRightToCenterIconThinSharp } from "../static/sharp/a.js";
import { ArrowDownLeftAndArrowUpRightToCenterIconLight as ArrowDownLeftAndArrowUpRightToCenterIconLightSharpDuotone, ArrowDownLeftAndArrowUpRightToCenterIconRegular as ArrowDownLeftAndArrowUpRightToCenterIconRegularSharpDuotone, ArrowDownLeftAndArrowUpRightToCenterIconSolid as ArrowDownLeftAndArrowUpRightToCenterIconSolidSharpDuotone, ArrowDownLeftAndArrowUpRightToCenterIconThin as ArrowDownLeftAndArrowUpRightToCenterIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowDownLeftAndArrowUpRightToCenterIconLightClassic,
    "regular": ArrowDownLeftAndArrowUpRightToCenterIconRegularClassic,
    "solid": ArrowDownLeftAndArrowUpRightToCenterIconSolidClassic,
    "thin": ArrowDownLeftAndArrowUpRightToCenterIconThinClassic,
  },
  "duotone": {
    "default": ArrowDownLeftAndArrowUpRightToCenterIconDefaultDuotone,
    "light": ArrowDownLeftAndArrowUpRightToCenterIconLightDuotone,
    "regular": ArrowDownLeftAndArrowUpRightToCenterIconRegularDuotone,
    "thin": ArrowDownLeftAndArrowUpRightToCenterIconThinDuotone,
  },
  "sharp": {
    "light": ArrowDownLeftAndArrowUpRightToCenterIconLightSharp,
    "regular": ArrowDownLeftAndArrowUpRightToCenterIconRegularSharp,
    "solid": ArrowDownLeftAndArrowUpRightToCenterIconSolidSharp,
    "thin": ArrowDownLeftAndArrowUpRightToCenterIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowDownLeftAndArrowUpRightToCenterIconLightSharpDuotone,
    "regular": ArrowDownLeftAndArrowUpRightToCenterIconRegularSharpDuotone,
    "solid": ArrowDownLeftAndArrowUpRightToCenterIconSolidSharpDuotone,
    "thin": ArrowDownLeftAndArrowUpRightToCenterIconThinSharpDuotone,
  },
};

export const ArrowDownLeftAndArrowUpRightToCenterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
