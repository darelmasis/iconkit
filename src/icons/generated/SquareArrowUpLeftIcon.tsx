import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SquareArrowUpLeftIconLight as SquareArrowUpLeftIconLightClassic, SquareArrowUpLeftIconRegular as SquareArrowUpLeftIconRegularClassic, SquareArrowUpLeftIconSolid as SquareArrowUpLeftIconSolidClassic, SquareArrowUpLeftIconThin as SquareArrowUpLeftIconThinClassic } from "../static/classic/s.js";
import { SquareArrowUpLeftIconDefault as SquareArrowUpLeftIconDefaultDuotone, SquareArrowUpLeftIconLight as SquareArrowUpLeftIconLightDuotone, SquareArrowUpLeftIconRegular as SquareArrowUpLeftIconRegularDuotone, SquareArrowUpLeftIconThin as SquareArrowUpLeftIconThinDuotone } from "../static/duotone/s.js";
import { SquareArrowUpLeftIconLight as SquareArrowUpLeftIconLightSharp, SquareArrowUpLeftIconRegular as SquareArrowUpLeftIconRegularSharp, SquareArrowUpLeftIconSolid as SquareArrowUpLeftIconSolidSharp, SquareArrowUpLeftIconThin as SquareArrowUpLeftIconThinSharp } from "../static/sharp/s.js";
import { SquareArrowUpLeftIconLight as SquareArrowUpLeftIconLightSharpDuotone, SquareArrowUpLeftIconRegular as SquareArrowUpLeftIconRegularSharpDuotone, SquareArrowUpLeftIconSolid as SquareArrowUpLeftIconSolidSharpDuotone, SquareArrowUpLeftIconThin as SquareArrowUpLeftIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SquareArrowUpLeftIconLightClassic,
    "regular": SquareArrowUpLeftIconRegularClassic,
    "solid": SquareArrowUpLeftIconSolidClassic,
    "thin": SquareArrowUpLeftIconThinClassic,
  },
  "duotone": {
    "default": SquareArrowUpLeftIconDefaultDuotone,
    "light": SquareArrowUpLeftIconLightDuotone,
    "regular": SquareArrowUpLeftIconRegularDuotone,
    "thin": SquareArrowUpLeftIconThinDuotone,
  },
  "sharp": {
    "light": SquareArrowUpLeftIconLightSharp,
    "regular": SquareArrowUpLeftIconRegularSharp,
    "solid": SquareArrowUpLeftIconSolidSharp,
    "thin": SquareArrowUpLeftIconThinSharp,
  },
  "sharp-duotone": {
    "light": SquareArrowUpLeftIconLightSharpDuotone,
    "regular": SquareArrowUpLeftIconRegularSharpDuotone,
    "solid": SquareArrowUpLeftIconSolidSharpDuotone,
    "thin": SquareArrowUpLeftIconThinSharpDuotone,
  },
};

export const SquareArrowUpLeftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
