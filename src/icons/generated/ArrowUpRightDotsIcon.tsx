import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ArrowUpRightDotsIconLight as ArrowUpRightDotsIconLightClassic, ArrowUpRightDotsIconRegular as ArrowUpRightDotsIconRegularClassic, ArrowUpRightDotsIconSolid as ArrowUpRightDotsIconSolidClassic, ArrowUpRightDotsIconThin as ArrowUpRightDotsIconThinClassic } from "../static/classic/a.js";
import { ArrowUpRightDotsIconDefault as ArrowUpRightDotsIconDefaultDuotone, ArrowUpRightDotsIconLight as ArrowUpRightDotsIconLightDuotone, ArrowUpRightDotsIconRegular as ArrowUpRightDotsIconRegularDuotone, ArrowUpRightDotsIconThin as ArrowUpRightDotsIconThinDuotone } from "../static/duotone/a.js";
import { ArrowUpRightDotsIconLight as ArrowUpRightDotsIconLightSharp, ArrowUpRightDotsIconRegular as ArrowUpRightDotsIconRegularSharp, ArrowUpRightDotsIconSolid as ArrowUpRightDotsIconSolidSharp, ArrowUpRightDotsIconThin as ArrowUpRightDotsIconThinSharp } from "../static/sharp/a.js";
import { ArrowUpRightDotsIconLight as ArrowUpRightDotsIconLightSharpDuotone, ArrowUpRightDotsIconRegular as ArrowUpRightDotsIconRegularSharpDuotone, ArrowUpRightDotsIconSolid as ArrowUpRightDotsIconSolidSharpDuotone, ArrowUpRightDotsIconThin as ArrowUpRightDotsIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ArrowUpRightDotsIconLightClassic,
    "regular": ArrowUpRightDotsIconRegularClassic,
    "solid": ArrowUpRightDotsIconSolidClassic,
    "thin": ArrowUpRightDotsIconThinClassic,
  },
  "duotone": {
    "default": ArrowUpRightDotsIconDefaultDuotone,
    "light": ArrowUpRightDotsIconLightDuotone,
    "regular": ArrowUpRightDotsIconRegularDuotone,
    "thin": ArrowUpRightDotsIconThinDuotone,
  },
  "sharp": {
    "light": ArrowUpRightDotsIconLightSharp,
    "regular": ArrowUpRightDotsIconRegularSharp,
    "solid": ArrowUpRightDotsIconSolidSharp,
    "thin": ArrowUpRightDotsIconThinSharp,
  },
  "sharp-duotone": {
    "light": ArrowUpRightDotsIconLightSharpDuotone,
    "regular": ArrowUpRightDotsIconRegularSharpDuotone,
    "solid": ArrowUpRightDotsIconSolidSharpDuotone,
    "thin": ArrowUpRightDotsIconThinSharpDuotone,
  },
};

export const ArrowUpRightDotsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
