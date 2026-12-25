import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpRightAndArrowDownLeftFromCenterIconLight as ArrowUpRightAndArrowDownLeftFromCenterIconLightClassic, ArrowUpRightAndArrowDownLeftFromCenterIconRegular as ArrowUpRightAndArrowDownLeftFromCenterIconRegularClassic, ArrowUpRightAndArrowDownLeftFromCenterIconSolid as ArrowUpRightAndArrowDownLeftFromCenterIconSolidClassic, ArrowUpRightAndArrowDownLeftFromCenterIconThin as ArrowUpRightAndArrowDownLeftFromCenterIconThinClassic } from "../static/classic/a.js";
import { ArrowUpRightAndArrowDownLeftFromCenterIconDefault as ArrowUpRightAndArrowDownLeftFromCenterIconDefaultDuotone, ArrowUpRightAndArrowDownLeftFromCenterIconLight as ArrowUpRightAndArrowDownLeftFromCenterIconLightDuotone, ArrowUpRightAndArrowDownLeftFromCenterIconRegular as ArrowUpRightAndArrowDownLeftFromCenterIconRegularDuotone, ArrowUpRightAndArrowDownLeftFromCenterIconThin as ArrowUpRightAndArrowDownLeftFromCenterIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpRightAndArrowDownLeftFromCenterIconLight as ArrowUpRightAndArrowDownLeftFromCenterIconLightSharp, ArrowUpRightAndArrowDownLeftFromCenterIconRegular as ArrowUpRightAndArrowDownLeftFromCenterIconRegularSharp, ArrowUpRightAndArrowDownLeftFromCenterIconSolid as ArrowUpRightAndArrowDownLeftFromCenterIconSolidSharp, ArrowUpRightAndArrowDownLeftFromCenterIconThin as ArrowUpRightAndArrowDownLeftFromCenterIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpRightAndArrowDownLeftFromCenterIconLight as ArrowUpRightAndArrowDownLeftFromCenterIconLightSharpDuotone, ArrowUpRightAndArrowDownLeftFromCenterIconRegular as ArrowUpRightAndArrowDownLeftFromCenterIconRegularSharpDuotone, ArrowUpRightAndArrowDownLeftFromCenterIconSolid as ArrowUpRightAndArrowDownLeftFromCenterIconSolidSharpDuotone, ArrowUpRightAndArrowDownLeftFromCenterIconThin as ArrowUpRightAndArrowDownLeftFromCenterIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpRightAndArrowDownLeftFromCenterIconLightClassic,
    "regular": ArrowUpRightAndArrowDownLeftFromCenterIconRegularClassic,
    "solid": ArrowUpRightAndArrowDownLeftFromCenterIconSolidClassic,
    "thin": ArrowUpRightAndArrowDownLeftFromCenterIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpRightAndArrowDownLeftFromCenterIconDefaultDuotone,
    "light": ArrowUpRightAndArrowDownLeftFromCenterIconLightDuotone,
    "regular": ArrowUpRightAndArrowDownLeftFromCenterIconRegularDuotone,
    "thin": ArrowUpRightAndArrowDownLeftFromCenterIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpRightAndArrowDownLeftFromCenterIconLightSharp,
    "regular": ArrowUpRightAndArrowDownLeftFromCenterIconRegularSharp,
    "solid": ArrowUpRightAndArrowDownLeftFromCenterIconSolidSharp,
    "thin": ArrowUpRightAndArrowDownLeftFromCenterIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpRightAndArrowDownLeftFromCenterIconLightSharpDuotone,
    "regular": ArrowUpRightAndArrowDownLeftFromCenterIconRegularSharpDuotone,
    "solid": ArrowUpRightAndArrowDownLeftFromCenterIconSolidSharpDuotone,
    "thin": ArrowUpRightAndArrowDownLeftFromCenterIconThinSharpDuotone,
  },
};

export const ArrowUpRightAndArrowDownLeftFromCenterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
